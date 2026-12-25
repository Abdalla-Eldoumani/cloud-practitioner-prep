import { useEffect, useRef, useState } from "react";
import { useStore } from "@nanostores/react";
import { useBank, type LoadedBank } from "@/lib/bank";
import { buildDomainQuiz, buildDrill, shuffle } from "@/lib/exam";
import type { WeekCard } from "@/lib/plan";
import { dueToday, orderReviewQueue } from "@/lib/review";
import {
  answer,
  canShow,
  dealSet,
  goTo,
  isAnswered,
  isRight,
  tally,
  togglePick,
} from "@/lib/run";
import { scoreAttempt } from "@/lib/scoring";
import { $progress, askAgain, clearMissed, noteAnswers, recordAttempt, recordQuestionResults } from "@/lib/store";
import type { Domain, QuizMode, RunSession } from "@/lib/types";
import AnswerList from "@/components/run/AnswerList";
import NextStep from "@/components/run/NextStep";
import { NotSaved, Options, Stage, StageBar, Stem, Waiting, Why, bringUp, type Mark } from "@/components/run/parts";

// A set of questions with an answer after each one: practice in one domain or all
// of them, your weak spots, or your old mistakes.

interface Props {
  mode: Exclude<QuizMode, "exam">;
  title: string;
  domain?: Domain;
  count: number;
  week?: WeekCard[]; // given to a review, so it can lead on to the next run
}

interface Dealt {
  session: RunSession;
  startedAt: number;
  about?: string; // what the set was built from, when that is worth saying
  waiting: number; // review only: mistakes that did not fit in this set
}

function deal({ mode, domain, count }: Props, bank: LoadedBank): Dealt | null {
  const progress = $progress.get();
  const made = (ids: string[], about?: string, waiting = 0): Dealt | null =>
    ids.length === 0 ? null : { session: dealSet(ids, bank.byId), startedAt: Date.now(), about, waiting };

  if (mode === "review") {
    const schedule = progress.reviewSchedule ?? {};
    const listed = [...new Set([...progress.flaggedQuestions, ...progress.incorrectQuestions])];
    // A question that has left the bank can't be answered, so it would wait here forever.
    listed.filter((id) => !bank.byId[id]).forEach(clearMissed);
    const all = listed.filter((id) => bank.byId[id]);
    const due = window.location.hash === "#warm-up" ? dueToday(all, schedule) : all;
    const ordered = orderReviewQueue(due, schedule);
    return made(ordered.slice(0, count), undefined, Math.max(0, ordered.length - count));
  }
  if (mode === "drill") {
    const { questions, weakTopics } = buildDrill(bank.questions, progress, count);
    const about = weakTopics.length > 0 ? `From the topics you miss most: ${weakTopics.join(", ")}.` : undefined;
    return made(questions.map((q) => q.id), about);
  }
  const questions = domain
    ? buildDomainQuiz(bank.questions, domain, count)
    : shuffle(bank.questions).slice(0, count);
  return made(questions.map((q) => q.id));
}

export default function SetPlayer(props: Props) {
  const { mode, title, domain, count, week } = props;
  const progress = useStore($progress);
  const { bank, failed, retry } = useBank();
  // Undefined while the bank loads, null when there is nothing to ask.
  const [dealt, setDealt] = useState<Dealt | null>();
  const [picked, setPicked] = useState<string[]>([]);
  const [over, setOver] = useState(false);
  const main = useRef<HTMLButtonElement>(null);
  const reason = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    if (bank) setDealt(deal({ mode, title, domain, count }, bank));
  }, [bank, mode, title, domain, count]);

  const session = dealt?.session;
  const at = session?.at ?? 0;
  const step = session?.steps[at];
  const question = step?.ask ? bank?.byId[step.ask] : undefined;
  const answered = step ? isAnswered(step) : false;
  const need = question?.correct.length ?? 1;

  function set(next: RunSession) {
    if (dealt) setDealt({ ...dealt, session: next });
    setPicked([]);
  }

  function check(choice: string[]) {
    if (!session || !bank || !question || answered) return;
    const next = answer(session, choice, bank.byId);
    set(next);
    noteAnswers([{ questionId: question.id, correct: isRight(next.steps[at], bank.byId) }]);
  }

  function pick(id: string) {
    if (!question || answered) return;
    if (question.type === "single") return check([id]);
    setPicked(togglePick(picked, id, need));
  }

  function forward() {
    if (!dealt || !session || !bank) return;
    if (at + 1 < session.steps.length) {
      set(goTo(session, at + 1));
      window.scrollTo({ top: 0 });
      return;
    }
    const questions = session.steps.map((s) => bank.byId[s.ask!]);
    const answers = session.steps.map((s) => ({ questionId: s.ask!, selected: s.picked ?? [], flagged: false }));
    const seconds = Math.round((Date.now() - dealt.startedAt) / 1000);
    recordAttempt(scoreAttempt(questions, answers, mode, seconds), domain ?? "all");
    recordQuestionResults(
      session.steps.map((s, i) => ({
        questionId: s.ask!,
        topic: questions[i].topic,
        domain: questions[i].domain,
        correct: isRight(s, bank.byId),
      })),
    );
    setOver(true);
    window.scrollTo({ top: 0 });
  }

  useEffect(() => {
    if (!answered) return;
    main.current?.focus({ preventScroll: true });
    bringUp(reason.current);
  }, [answered, at]);

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.metaKey || e.ctrlKey || e.altKey || e.repeat || over || !session || !step?.order) return;
      if (document.querySelector('[aria-modal="true"]:not([hidden])')) return;
      const n = Number(e.key);
      if (!answered && n >= 1 && n <= step.order.length) {
        e.preventDefault();
        pick(step.order[n - 1]);
      } else if (e.key === "ArrowLeft" && at > 0) {
        e.preventDefault();
        set(goTo(session, at - 1));
      } else if (e.key === "Enter" && !(e.target as HTMLElement | null)?.closest("button, a, summary")) {
        e.preventDefault();
        main.current?.click();
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  const again = () => {
    setOver(false);
    if (bank) setDealt(deal(props, bank));
    window.scrollTo({ top: 0 });
  };

  if (failed || dealt === undefined) return <Waiting title={title} failed={failed} retry={retry} />;

  if (dealt === null || !session || !bank) {
    return (
      <>
        <StageBar title={title} />
        <Stage>
          <div className="card card-outlined deal">
            <h1 className="card-title">Nothing to go over.</h1>
            <div className="px-5 pb-7 pt-5 sm:px-8.5">
              <p className="t-lead">
                Questions you get wrong collect here. So do the right ones you tell the site you guessed.
              </p>
              <a href="/" className="btn btn-primary mt-6">
                Back to the week
              </a>
            </div>
          </div>
        </Stage>
      </>
    );
  }

  if (over) {
    const { right, total } = tally(session, bank.byId);
    const missed = session.steps.filter((s) => !isRight(s, bank.byId));
    return (
      <>
        <StageBar title={title} />
        <Stage>
          <div className="card card-outlined deal">
            <h1 className="card-title">
              {right} of {total}
            </h1>
            <div className="px-5 pb-7 pt-5 sm:px-8.5 sm:pb-8">
              <p className="t-lead">
                {mode === "review"
                  ? "The ones you got right wait a little longer before they come back. Right on three different days and they leave the list."
                  : missed.length === 0
                    ? "Every one of them."
                    : "The ones you missed will come back."}
              </p>
              {week ? (
                <NextStep week={week} progress={progress}>
                  {dealt.waiting > 0 && (
                    <button type="button" onClick={again} className="btn btn-quiet">
                      Go over {Math.min(dealt.waiting, count)} more
                    </button>
                  )}
                  <a href="/" className="btn btn-quiet">
                    Back to the week
                  </a>
                </NextStep>
              ) : (
                <div className="mt-6">
                  <NotSaved />
                  <div className="flex flex-wrap gap-x-2 gap-y-3">
                    <button type="button" onClick={again} className="btn btn-primary">
                      {count} more
                    </button>
                    <a href="/" className="btn btn-quiet">
                      Back to the week
                    </a>
                  </div>
                </div>
              )}
            </div>
          </div>
          {missed.length > 0 && (
            <section className="mt-12">
              <h2 className="t-title mb-4">What you missed</h2>
              <AnswerList
                answers={missed.map((s) => ({ question: bank.byId[s.ask!], order: s.order!, picked: s.picked ?? [] }))}
                clues={bank.clues}
                taughtBy={bank.taughtBy}
              />
            </section>
          )}
        </Stage>
      </>
    );
  }

  const marks = session.steps.map((s): Mark => (!isAnswered(s) ? "open" : isRight(s, bank.byId) ? "right" : "missed"));
  const right = step !== undefined && answered && isRight(step, bank.byId);
  const taught = question && bank.taughtBy[question.id];

  return (
    <>
      <StageBar
        title={title}
        steps={{
          marks,
          at,
          noun: "Question",
          canShow: (i) => canShow(session, i),
          onShow: (i) => set(goTo(session, i)),
        }}
      />
      <Stage>
        <h1 className="sr-only">{title}</h1>
        {question && step?.order && (
          <article key={at} className="card card-outlined deal px-5 py-6 sm:px-8.5 sm:py-8 short:py-4.5">
            {at === 0 && dealt.about && !answered && <p className="t-small mb-3 text-ink-2">{dealt.about}</p>}
            <Stem question={question} clues={answered ? (bank.clues[question.id] ?? []) : undefined} />
            <Options
              question={question}
              order={step.order}
              picked={step.picked ?? picked}
              revealed={answered}
              onPick={pick}
            />
            <div aria-live="polite">
              {answered && (
                <div className="rise mt-5 short:mt-3">
                  <p className="t-sub pb-0.5">{right ? "Right." : "Not this one."}</p>
                  <Why
                    key={question.id}
                    ref={reason}
                    question={question}
                    picked={step.picked}
                    onGuess={right && mode !== "review" ? () => askAgain(question.id) : undefined}
                  >
                    {mode === "review" && (
                      <button type="button" className="link" onClick={() => clearMissed(question.id)}>
                        I know this now. Take it off the list
                      </button>
                    )}
                    {!right && taught && (
                      <a className="link" href={`/run/${taught.slug}`}>
                        The run: {taught.title}
                      </a>
                    )}
                  </Why>
                </div>
              )}
            </div>
          </article>
        )}
        <div className="stage-foot">
          {at > 0 && (
            <button type="button" onClick={() => set(goTo(session, at - 1))} className="btn btn-quiet">
              Back
            </button>
          )}
          <span className="flex-1" />
          {answered ? (
            <button ref={main} type="button" onClick={forward} className="btn btn-primary">
              {at + 1 < session.steps.length ? "Next" : "Finish"}
            </button>
          ) : (
            need > 1 && (
              <button
                ref={main}
                type="button"
                disabled={picked.length !== need}
                onClick={() => check(picked)}
                className="btn btn-primary"
              >
                {picked.length === need ? "Check" : `Pick ${need}`}
              </button>
            )
          )}
        </div>
      </Stage>
    </>
  );
}
