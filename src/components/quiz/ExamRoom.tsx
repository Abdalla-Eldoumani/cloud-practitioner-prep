import { useCallback, useEffect, useRef, useState } from "react";
import { useBank, type LoadedBank } from "@/lib/bank";
import { EXAM } from "@/lib/constants";
import { buildMockExam, remainingSeconds } from "@/lib/exam";
import {
  clearSavedExam,
  confirmDiscardExam,
  readSavedExam,
  writeSavedExam,
  type SavedExam,
} from "@/lib/exam-save";
import { orderedOptions } from "@/lib/options";
import type { WeekCard } from "@/lib/plan";
import { togglePick } from "@/lib/run";
import { isAnswerCorrect, scoreAttempt } from "@/lib/scoring";
import { $progress, noteAnswers, recordAttempt, recordMockSeen, recordQuestionResults } from "@/lib/store";
import type { AttemptResult } from "@/lib/types";
import { Options, Stage, StageBar, Stem } from "@/components/run/parts";
import ExamList from "./ExamList";
import ExamResults from "./ExamResults";

const TITLE = "Full mock exam";
const MINUTES = EXAM.timeLimitSeconds / 60;

// Seconds left at which the clock changes colour and is read out.
const WARN = 300;
const LAST = 60;

const clock = (seconds: number) =>
  `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, "0")}`;

export default function ExamRoom({ week }: { week: WeekCard[] }) {
  const { bank, failed, retry } = useBank();
  // The attempt in progress is one object, and every change to it is stored, so a
  // closed tab loses nothing. The clock runs from startedAt either way.
  const [exam, setExam] = useState<SavedExam | null>(null);
  const [at, setAt] = useState(0);
  const [listOpen, setListOpen] = useState(false);
  const [now, setNow] = useState(() => Date.now());
  const [waiting, setWaiting] = useState<SavedExam | null>(null);
  const [done, setDone] = useState<{ exam: SavedExam; result: AttemptResult } | null>(null);

  const finish = useCallback(
    (last: SavedExam) => {
      if (!bank) return;
      const questions = last.questionIds.map((id) => bank.byId[id]);
      const seconds = Math.min(EXAM.timeLimitSeconds, Math.round((Date.now() - last.startedAt) / 1000));
      const answers = questions.map((q) => ({
        questionId: q.id,
        selected: last.answers[q.id] ?? [],
        flagged: last.flags.includes(q.id),
      }));
      const graded = questions.map((q) => ({
        questionId: q.id,
        topic: q.topic,
        domain: q.domain,
        correct: isAnswerCorrect(q, last.answers[q.id] ?? []),
      }));
      const result = scoreAttempt(questions, answers, "exam", seconds);
      clearSavedExam();
      recordAttempt(result, "all", []);
      recordQuestionResults(graded);
      noteAnswers(graded);
      recordMockSeen(last.questionIds);
      setExam(null);
      setListOpen(false);
      setDone({ exam: last, result });
      window.scrollTo({ top: 0 });
    },
    [bank],
  );

  const resume = useCallback(() => {
    const saved = readSavedExam();
    if (!saved || !bank) return;
    // A content update may have dropped a question since the exam was started.
    const questionIds = saved.questionIds.filter((id) => bank.byId[id]);
    if (questionIds.length === 0) {
      clearSavedExam();
      setWaiting(null);
      return;
    }
    const kept = { ...saved, questionIds, answers: saved.answers ?? {}, flags: saved.flags ?? [] };
    const firstEmpty = questionIds.findIndex((id) => !kept.answers[id]?.length);
    setNow(Date.now());
    setAt(Math.max(0, firstEmpty));
    setExam(kept);
  }, [bank]);

  // The banner on the other pages links to #resume.
  useEffect(() => {
    if (!bank) return;
    setWaiting(readSavedExam());
    if (window.location.hash === "#resume") {
      window.history.replaceState(null, "", window.location.pathname);
      resume();
    }
  }, [bank, resume]);

  function start() {
    if (!bank) return;
    if (readSavedExam() !== null && !confirmDiscardExam()) return;
    const questions = buildMockExam(bank.questions, EXAM.questionCount, $progress.get().mockSeen);
    const startedAt = Date.now();
    setNow(startedAt);
    setAt(0);
    setDone(null);
    setExam({
      questionIds: questions.map((q) => q.id),
      optionOrder: Object.fromEntries(questions.map((q) => [q.id, orderedOptions(q).map((o) => o.id)])),
      answers: {},
      flags: [],
      startedAt,
    });
    window.scrollTo({ top: 0 });
  }

  useEffect(() => {
    if (exam) writeSavedExam(exam);
  }, [exam]);

  const running = exam !== null;
  useEffect(() => {
    if (!running) return;
    const id = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(id);
  }, [running]);

  const left = exam ? remainingSeconds(EXAM.timeLimitSeconds, exam.startedAt, now) : 0;
  useEffect(() => {
    if (exam && left <= 0) finish(exam);
  }, [exam, left, finish]);

  if (done && bank) {
    return <ExamResults exam={done.exam} result={done.result} bank={bank} week={week} onAgain={start} />;
  }
  if (exam && bank) {
    return (
      <Room
        exam={exam}
        bank={bank}
        at={at}
        left={Math.max(0, left)}
        listOpen={listOpen}
        onList={setListOpen}
        onShow={(i) => {
          setAt(i);
          setListOpen(false);
          window.scrollTo({ top: 0 });
        }}
        onChange={setExam}
        onHandIn={() => finish(exam)}
      />
    );
  }

  return (
    <>
      <StageBar title={TITLE} />
      <Stage>
        <article className="card card-outlined deal">
          <h1 className="card-title">
            {EXAM.questionCount} questions, {MINUTES} minutes.
          </h1>
          <div className="ruled">
            <p>No feedback until you hand it in, like the real exam.</p>
            <p>The clock keeps running if you close the page. Your answers are kept.</p>
            <p>
              On the real one, {EXAM.questionCount - EXAM.scoredCount} questions don&apos;t count and you are not told
              which. Here every one counts.
            </p>
          </div>
        </article>
        <div className="mt-7 flex flex-wrap items-center gap-2">
          {failed ? (
            <>
              <p className="basis-full">The questions did not load. Check your connection.</p>
              <button type="button" onClick={retry} className="btn btn-primary">
                Try again
              </button>
            </>
          ) : waiting ? (
            <>
              <button type="button" onClick={resume} className="btn btn-primary">
                {remainingSeconds(EXAM.timeLimitSeconds, waiting.startedAt, now) > 0
                  ? "Go back to the one you started"
                  : "Time ran out on the last one. See the result"}
              </button>
              <button type="button" onClick={start} className="btn btn-quiet">
                Start a new one
              </button>
            </>
          ) : (
            <button type="button" onClick={start} disabled={!bank} className="btn btn-primary">
              Start the clock
            </button>
          )}
        </div>
      </Stage>
    </>
  );
}

interface RoomProps {
  exam: SavedExam;
  bank: LoadedBank;
  at: number;
  left: number;
  listOpen: boolean;
  onList: (open: boolean) => void;
  onShow: (at: number) => void;
  onChange: (exam: SavedExam) => void;
  onHandIn: () => void;
}

function Room({ exam, bank, at, left, listOpen, onList, onShow, onChange, onHandIn }: RoomProps) {
  const id = exam.questionIds[at];
  const question = bank.byId[id];
  const total = exam.questionIds.length;
  const picked = exam.answers[id] ?? [];
  const flagged = exam.flags.includes(id);
  const lastOne = at === total - 1;
  // A question that wants two answers and has one is still open.
  const open = new Set(
    exam.questionIds.filter((q) => (exam.answers[q]?.length ?? 0) < bank.byId[q].correct.length),
  );
  const main = useRef<HTMLButtonElement>(null);

  function pick(option: string) {
    const next = togglePick(picked, option, question.correct.length);
    onChange({ ...exam, answers: { ...exam.answers, [id]: next } });
  }

  function flag() {
    onChange({ ...exam, flags: flagged ? exam.flags.filter((x) => x !== id) : [...exam.flags, id] });
  }

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.metaKey || e.ctrlKey || e.altKey || e.repeat) return;
      if (document.querySelector('[aria-modal="true"]:not([hidden])')) return;
      const n = Number(e.key);
      const order = exam.optionOrder[id];
      if (n >= 1 && n <= order.length) {
        e.preventDefault();
        pick(order[n - 1]);
      } else if (e.key === "ArrowLeft" && at > 0) {
        e.preventDefault();
        onShow(at - 1);
      } else if (e.key === "ArrowRight" && !lastOne) {
        e.preventDefault();
        onShow(at + 1);
      } else if (e.key === "f") {
        flag();
      } else if (e.key === "Enter" && !(e.target as HTMLElement | null)?.closest("button, a")) {
        e.preventDefault();
        main.current?.click();
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  const colour = left <= LAST ? "bg-err text-paper" : left <= WARN ? "bg-[var(--marker)] text-[var(--marker-ink)]" : "";

  return (
    <>
      <header className="sticky top-0 z-30 flex items-center gap-4 bg-ink-1 px-4 py-2.5 text-ink-inverse sm:px-6">
        <p className={`t-title -mx-1.5 rounded-[5px] px-1.5 tabular-nums ${colour}`}>
          <span className="sr-only">Time left </span>
          {clock(left)}
        </p>
        <p className="t-small mr-auto tabular-nums sm:text-base">
          {total - open.size} of {total}
          <span className="max-sm:hidden"> answered</span>
        </p>
        <button
          type="button"
          onClick={() => onList(true)}
          className="t-label rounded-control border-2 border-ink-inverse/50 px-3.5 py-2 hover:border-ink-inverse"
        >
          All questions
        </button>
        <span className="sr-only" aria-live="polite">
          {left <= LAST ? "One minute left" : left <= WARN ? "Five minutes left" : ""}
        </span>
      </header>
      <Stage>
        <h1 className="sr-only">{TITLE}</h1>
        <article key={id} className="card card-outlined min-h-96 px-5 py-6 sm:px-8.5 sm:py-8 short:min-h-0 short:py-4.5">
          <div className="mb-2 flex items-center justify-between gap-4">
            <p className="t-small text-ink-2">
              {at + 1} of {total}
            </p>
            <button
              type="button"
              aria-pressed={flagged}
              onClick={flag}
              className={`t-small -my-1 flex items-center gap-2 rounded-[5px] px-2 py-1 ${flagged ? "bg-[var(--marker)] text-[var(--marker-ink)]" : "text-ink-2 hover:text-ink-1"}`}
            >
              <svg width="14" height="16" viewBox="0 0 14 16" fill={flagged ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2" strokeLinejoin="round" aria-hidden="true">
                <path d="M2 15V1.5h10L9 5.2 12 9H2" />
              </svg>
              {flagged ? "Coming back to this" : "Come back to this"}
            </button>
          </div>
          <Stem question={question} />
          <Options
            question={question}
            order={exam.optionOrder[id]}
            picked={picked}
            revealed={false}
            onPick={pick}
          />
        </article>
        <div className="stage-foot">
          {at > 0 && (
            <button type="button" onClick={() => onShow(at - 1)} className="btn btn-quiet">
              Back
            </button>
          )}
          <span className="flex-1" />
          <button
            ref={main}
            type="button"
            onClick={() => (lastOne ? onList(true) : onShow(at + 1))}
            className="btn btn-primary"
          >
            {lastOne ? "Hand it in" : "Next"}
          </button>
        </div>
      </Stage>
      {listOpen && (
        <ExamList exam={exam} open={open} at={at} onShow={onShow} onClose={() => onList(false)} onHandIn={onHandIn} />
      )}
    </>
  );
}
