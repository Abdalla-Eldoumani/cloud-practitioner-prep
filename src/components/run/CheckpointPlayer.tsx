import { useEffect, useRef, useState } from "react";
import { useStore } from "@nanostores/react";
import { checkpointKey } from "@/data/week";
import { useBank, type LoadedBank } from "@/lib/bank";
import type { WeekCard } from "@/lib/plan";
import {
  answer,
  askedIds,
  dealCheckpoint,
  goTo,
  isRight,
  restore,
  tally,
  togglePick,
} from "@/lib/run";
import { $progress, finishRun, noteAnswers, recordQuestionResults, saveRun } from "@/lib/store";
import type { ProgressState, RunSession } from "@/lib/types";
import AnswerList from "./AnswerList";
import NextStep from "./NextStep";
import { Options, Stage, StageBar, Stem, Waiting, type Mark } from "./parts";

// Below this many right, the runs behind the misses are worth another go before
// moving on. It is the same share as a comfortable pass on the exam.
const GOOD_ENOUGH = 9;

// Runs to do again in one go. Every miss could name its own, and that is the whole day over.
const AT_ONCE = 3;

interface Props {
  day: number;
  // Every run up to this day, with the questions a checkpoint may ask about it.
  runs: { slug: string; title: string; day: number; test: string[] }[];
  week: WeekCard[];
}

export default function CheckpointPlayer(props: Props) {
  const { bank, failed, retry } = useBank();
  if (!bank) return <Waiting title={`Checkpoint for day ${props.day}`} failed={failed} retry={retry} />;
  return <Checkpoint {...props} loaded={bank} />;
}

function Checkpoint({ day, runs, week, loaded }: Props & { loaded: LoadedBank }) {
  const bank = loaded.byId;
  const key = checkpointKey(day);
  const progress = useStore($progress);
  const deal = () => dealCheckpoint(day, runs, bank, $progress.get().mockSeen);
  const [session, setSession] = useState(() => restore($progress.get().runs?.[key]?.open, 0, bank) ?? deal());
  const [over, setOver] = useState(false);
  const main = useRef<HTMLButtonElement>(null);

  const { at, steps } = session;
  const step = steps[at];
  const question = bank[step.ask!];
  const count = steps.length;
  // A question that wants two answers and has one is still open.
  const open = steps.flatMap((s, i) => ((s.picked?.length ?? 0) < bank[s.ask!].correct.length ? i : []));

  function show(to: number) {
    setSession(goTo(session, to));
    window.scrollTo({ top: 0 });
  }

  function pick(id: string) {
    const saved = answer(session, togglePick(step.picked ?? [], id, question.correct.length), bank);
    setSession(saved);
    saveRun(key, saved);
  }

  function handIn() {
    const results = steps.map((s) => ({ question: bank[s.ask!], correct: isRight(s, bank) }));
    recordQuestionResults(
      results.map(({ question: q, correct }) => ({ questionId: q.id, topic: q.topic, domain: q.domain, correct })),
    );
    noteAnswers(results.map(({ question: q, correct }) => ({ questionId: q.id, correct })));
    finishRun(key, tally(session, bank), askedIds(session));
    setOver(true);
    window.scrollTo({ top: 0 });
  }

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.metaKey || e.ctrlKey || e.altKey || e.repeat || over || !step.order) return;
      if (document.querySelector('[aria-modal="true"]:not([hidden])')) return;
      const n = Number(e.key);
      if (n >= 1 && n <= step.order.length) {
        e.preventDefault();
        pick(step.order[n - 1]);
      } else if (e.key === "ArrowLeft" && at > 0) {
        e.preventDefault();
        show(at - 1);
      } else if (e.key === "Enter" && !(e.target as HTMLElement | null)?.closest("button, a, summary")) {
        e.preventDefault();
        main.current?.click();
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  const title = `Checkpoint for day ${day}`;

  if (over) {
    return (
      <Results
        title={title}
        session={session}
        runs={runs}
        bank={loaded}
        week={week}
        progress={progress}
        onAgain={() => {
          setOver(false);
          setSession(deal());
          window.scrollTo({ top: 0 });
        }}
      />
    );
  }

  const marks = steps.map((_, i): Mark => (open.includes(i) ? "open" : "answered"));
  const lastOne = at === count - 1;

  return (
    <>
      <StageBar title={title} steps={{ marks, at, noun: "Question", canShow: () => true, onShow: show }} />
      <Stage>
        <h1 className="sr-only">{title}</h1>
        <article key={at} className="card card-outlined deal min-h-96 px-5 py-6 sm:px-8.5 sm:py-8 short:min-h-0 short:py-4.5">
          <p className="t-small mb-2 text-ink-2">
            {at + 1} of {count}
          </p>
          <Stem question={question} />
          <Options question={question} order={step.order!} picked={step.picked ?? []} revealed={false} onPick={pick} />
        </article>
        <div className="stage-foot">
          {at > 0 && (
            <button type="button" onClick={() => show(at - 1)} className="btn btn-quiet">
              Back
            </button>
          )}
          <span className="flex-1" />
          {open.length === 0 ? (
            <button ref={main} type="button" onClick={handIn} className="btn btn-primary">
              Hand it in
            </button>
          ) : (
            <button
              ref={main}
              type="button"
              onClick={() => show(lastOne ? open[0] : at + 1)}
              className="btn btn-primary"
            >
              {lastOne ? `Go to the ${open.length === 1 ? "one" : open.length} you left` : "Next"}
            </button>
          )}
        </div>
        {at === 0 && (
          <p className="mt-6 max-w-[34rem] text-ink-2">
            Twelve questions with no cards and no hints. Change any answer until you hand it in.
          </p>
        )}
      </Stage>
    </>
  );
}

interface ResultsProps {
  title: string;
  session: RunSession;
  runs: Props["runs"];
  bank: LoadedBank;
  week: WeekCard[];
  progress: ProgressState;
  onAgain: () => void;
}

function Results({ title, session, runs, bank, week, progress, onAgain }: ResultsProps) {
  const heading = useRef<HTMLHeadingElement>(null);
  useEffect(() => heading.current?.focus({ preventScroll: true }), []);

  const { right, total } = tally(session, bank.byId);
  const missed = session.steps.filter((s) => !isRight(s, bank.byId));
  const misses = (r: Props["runs"][number]) => missed.filter((s) => r.test.includes(s.ask!)).length;
  const again = runs
    .filter(misses)
    .sort((a, b) => misses(b) - misses(a))
    .slice(0, AT_ONCE);
  const [worst] = again;

  return (
    <>
      <StageBar title={title} />
      <Stage>
        <article className="card card-outlined deal">
          <h1 ref={heading} tabIndex={-1} className="card-title">
            {right} of {total}
          </h1>
          <div className="px-5 pb-7 pt-5 sm:px-8.5 sm:pb-8">
            <p className="t-lead">
              {right === total
                ? "Every one of them."
                : right >= GOOD_ENOUGH
                  ? "Good enough to move on. The ones you missed will come back."
                  : "Not there yet. Do these again first. The rest come back tomorrow morning."}
            </p>
            {right < GOOD_ENOUGH && (
              <ul className="mt-4 flex flex-wrap gap-2">
                {again.map((r) => (
                  <li key={r.slug}>
                    <a href={`/run/${r.slug}`} className="btn btn-secondary min-h-11 px-4 text-base">
                      {r.title}
                    </a>
                  </li>
                ))}
              </ul>
            )}
            <NextStep
              week={week}
              progress={progress}
              first={right < GOOD_ENOUGH ? { href: `/run/${worst.slug}`, label: `Start with ${worst.title}` } : undefined}
            >
              <a href="/" className="btn btn-quiet">
                Back to the week
              </a>
            </NextStep>
          </div>
        </article>

        {missed.length > 0 && (
          <section className="mt-12">
            <h2 className="t-title">What you missed</h2>
            <div className="mt-4">
              <AnswerList
                answers={missed.map((s) => ({ question: bank.byId[s.ask!], order: s.order!, picked: s.picked ?? [] }))}
                clues={bank.clues}
                taughtBy={bank.taughtBy}
              />
            </div>
          </section>
        )}
        <p className="t-small mt-8">
          <button type="button" onClick={onAgain} className="link">
            Try twelve other questions
          </button>
        </p>
      </Stage>
    </>
  );
}
