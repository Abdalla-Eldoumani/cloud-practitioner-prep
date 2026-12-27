import { useEffect, useRef, useState } from "react";
import { useStore } from "@nanostores/react";
import type { WeekCard } from "@/lib/plan";
import {
  TEST_PASS,
  answer,
  askedIds,
  canShow,
  dealRun,
  dealTest,
  finishSort,
  frontier,
  goTo,
  isAnswered,
  isRight,
  restore,
  tally,
  togglePick,
  type Bank,
} from "@/lib/run";
import { storageAvailable } from "@/lib/progress";
import { $progress, askAgain, dropRun, finishRun, noteAnswers, saveRun } from "@/lib/store";
import type { Run, RunCard, RunSession } from "@/lib/types";
import NextStep from "./NextStep";
import SortBack from "./SortBack";
import { Options, Rich, Stage, StageBar, Stem, Why, bringUp, type Mark } from "./parts";

interface Props {
  run: Run;
  bank: Bank;
  clues: Record<string, string[]>;
  week: WeekCard[];
  minutes: number;
  lesson?: { title: string; href: string };
}

export default function RunPlayer({ run, bank, clues, week, minutes, lesson }: Props) {
  const progress = useStore($progress);
  // Null until this browser has been asked for a half-finished run. The first card
  // front is the same either way, so the page is readable before that.
  const [session, setSession] = useState<RunSession | null>(null);
  const [side, setSide] = useState<"front" | "back">("front");
  const [picked, setPicked] = useState<string[]>([]);
  const [over, setOver] = useState<"run" | "test" | "failed-test" | null>(null);
  const [motion, setMotion] = useState<"" | "flip" | "deal">("");
  const main = useRef<HTMLButtonElement>(null);
  const reason = useRef<HTMLParagraphElement>(null);
  const top = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const open = restore($progress.get().runs?.[run.slug]?.open, run.cards.length, bank);
    setSession(open ?? dealRun(run, bank));
    if (open) setSide(sideOf(open));
    delete document.documentElement.dataset.resume;
  }, [run, bank]);

  const steps = session?.steps ?? run.cards.map((_, card) => ({ card }));
  const at = session?.at ?? 0;
  const step = session?.steps[at];
  const card: RunCard | undefined = step ? (step.card === undefined ? undefined : run.cards[step.card]) : run.cards[0];
  const question = step?.ask ? bank[step.ask] : undefined;
  const answered = step ? isAnswered(step) : false;
  const front = side === "front" && card !== undefined;

  // A returning question, or one without a card, opens on the question.
  function sideOf(s: RunSession): "front" | "back" {
    const here = s.steps[s.at];
    return here.card !== undefined && !here.repeat && !isAnswered(here) ? "front" : "back";
  }

  function show(next: RunSession) {
    setSession(next);
    setSide(sideOf(next));
    setPicked([]);
    setMotion("deal");
    top.current?.scrollIntoView({ block: "start" });
  }

  function flip() {
    setSide(front ? "back" : "front");
    setMotion("flip");
  }

  function check(choice: string[]) {
    if (!session || !question || answered) return;
    const next = answer(session, choice, bank);
    setSession(next);
    setMotion("");
    saveRun(run.slug, next);
    noteAnswers([{ questionId: question.id, correct: isRight(next.steps[at], bank) }]);
  }

  function pick(id: string) {
    if (!question || answered) return;
    if (question.type === "single") return check([id]);
    setPicked(togglePick(picked, id, question.correct.length));
  }

  function forward() {
    if (!session) return;
    const to = at < frontier(session) - 1 ? at + 1 : frontier(session);
    if (to < session.steps.length) return show(goTo(session, to));
    const score = tally(session, bank);
    if (session.kind === "test" && score.right < TEST_PASS) {
      dropRun(run.slug);
      setOver("failed-test");
    } else {
      finishRun(run.slug, score, askedIds(session));
      setOver(session.kind === "test" ? "test" : "run");
    }
    top.current?.scrollIntoView({ block: "start" });
  }

  function restart(next: RunSession) {
    setOver(null);
    show(next);
  }

  // The main button takes focus as the screen changes, so Enter always means "go
  // on" and a screen reader lands next to what is new.
  useEffect(() => {
    if (motion !== "" || answered) main.current?.focus({ preventScroll: true });
    if (motion === "" && answered) bringUp(reason.current);
  }, [at, side, answered, motion]);

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.metaKey || e.ctrlKey || e.altKey || e.repeat || over || !session) return;
      if (document.querySelector('[aria-modal="true"]:not([hidden])')) return;
      if (e.key === "ArrowLeft" && at > 0) {
        e.preventDefault();
        show(goTo(session, at - 1));
        return;
      }
      const n = Number(e.key);
      if (!front && question && !answered && n >= 1 && n <= (step?.order?.length ?? 0)) {
        e.preventDefault();
        pick(step!.order![n - 1]);
        return;
      }
      const onControl = (e.target as HTMLElement | null)?.closest("button, a, input, summary");
      if (e.key === "Enter" && !onControl) {
        e.preventDefault();
        main.current?.click();
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  if (session && over) {
    return (
      <Finished
        run={run}
        bank={bank}
        session={session}
        over={over}
        week={week}
        lesson={lesson}
        progress={progress}
        onCards={() => restart(dealRun(run, bank))}
      />
    );
  }

  const marks = steps.map((s): Mark => (!isAnswered(s) ? "open" : isRight(s, bank) ? "right" : "missed"));
  const right = step !== undefined && answered && isRight(step, bank);
  const comesBack = session !== null && !right && session.steps.slice(at + 1).some((s) => s.ask === step?.ask);
  const last = session !== null && frontier(session) === session.steps.length && at === session.steps.length - 1;
  const need = question?.correct.length ?? 1;

  return (
    <>
      <div ref={top} className="absolute top-0" />
      <StageBar
        title={run.title}
        steps={{
          marks,
          at,
          noun: "Card",
          canShow: (i) => session !== null && canShow(session, i),
          onShow: (i) => session && show(goTo(session, i)),
        }}
      />
      <Stage>
        <div className="stack" data-left={Math.min(2, steps.length - 1 - at)}>
          {front ? (
            <article key={`front-${at}`} className={`card ${motion}`}>
              <h1 className="card-title">{card.title}</h1>
              <div className="ruled">
                {card.text.map((p) => (
                  <p key={p}>
                    <Rich text={p} />
                  </p>
                ))}
                {card.rows && (
                  <dl className="sm:grid sm:grid-cols-[auto_1fr] sm:gap-x-5">
                    {card.rows.map(([term, meaning]) => (
                      <div key={term} className="sm:contents">
                        <dt>{term}</dt>
                        <dd>{meaning}</dd>
                      </div>
                    ))}
                  </dl>
                )}
              </div>
            </article>
          ) : (
            <article key={`back-${at}`} className={`card px-5 py-6 sm:px-8.5 sm:py-8 short:py-4.5 ${motion}`}>
              <h1 className="sr-only">{card?.title ?? run.title}</h1>
              {step?.repeat && !answered && <p className="t-small mb-2 text-ink-2">You missed this one a moment ago.</p>}
              {question && step?.order ? (
                <>
                  <Stem question={question} clues={answered ? clues[question.id] : undefined} />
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
                        <p className="t-sub pb-0.5">
                          {right ? "Right." : comesBack ? "Not this one. It comes back in a moment." : "Not this one."}
                        </p>
                        <Why
                          key={question.id}
                          ref={reason}
                          question={question}
                          picked={step.picked}
                          onGuess={right && !step.repeat ? () => askAgain(question.id) : undefined}
                        />
                      </div>
                    )}
                  </div>
                </>
              ) : (
                card?.sort && (
                  <SortBack
                    key={at}
                    sort={card.sort}
                    misses={step?.misses}
                    onDone={(misses) => {
                      if (!session) return;
                      const next = finishSort(session, misses);
                      setSession(next);
                      setMotion("");
                      saveRun(run.slug, next);
                    }}
                  />
                )
              )}
            </article>
          )}
        </div>

        <div className="stage-foot">
          {at > 0 && (
            <button type="button" onClick={() => session && show(goTo(session, at - 1))} className="btn btn-quiet">
              Back
            </button>
          )}
          {!front && card && (
            <button type="button" onClick={flip} className="btn btn-quiet">
              See the front
            </button>
          )}
          {front && at === 0 && !answered && session?.kind === "cards" && (
            <button type="button" onClick={() => show(dealTest(run, bank))} className="btn btn-quiet text-left">
              I know this, test me
            </button>
          )}
          <span className="flex-1" />
          {front ? (
            <button ref={main} type="button" onClick={flip} className="btn btn-primary">
              {answered ? "See the back" : "Flip it over"}
            </button>
          ) : answered ? (
            <button ref={main} type="button" onClick={forward} className="btn btn-primary">
              {last ? "Finish" : "Next"}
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

        {front && at === 0 && !answered && (
          <p className="mt-7 max-w-[34rem] text-ink-2">
            {run.cards.length} cards, about {minutes} minutes. After this you can {run.promise}.
          </p>
        )}
        {front && at > 0 && (
          <p className="t-small mt-5 text-ink-2">
            <a className="link" href={card.source} rel="noopener" target="_blank">
              The AWS page behind this card
            </a>
          </p>
        )}
      </Stage>
    </>
  );
}

interface FinishedProps {
  run: Run;
  bank: Bank;
  session: RunSession;
  over: "run" | "test" | "failed-test";
  week: WeekCard[];
  lesson?: { title: string; href: string };
  progress: ReturnType<typeof $progress.get>;
  onCards: () => void;
}

function Finished({ run, bank, session, over, week, lesson, progress, onCards }: FinishedProps) {
  const heading = useRef<HTMLHeadingElement>(null);
  useEffect(() => heading.current?.focus({ preventScroll: true }), []);

  const { right, total } = tally(session, bank);
  const missed = [
    ...new Set(
      session.steps
        .filter((s) => s.ask && !s.repeat && !isRight(s, bank))
        .map((s) => (s.card === undefined ? bank[s.ask!].topic : run.cards[s.card].title)),
    ),
  ];

  return (
    <>
      <StageBar title={run.title} />
      <Stage>
        <article className="card deal">
          <h1 ref={heading} tabIndex={-1} className="card-title">
            {over === "failed-test" ? "Worth doing the cards." : over === "test" ? "You know this one." : "Done."}
          </h1>
          <div className="px-5 pb-7 pt-5 sm:px-8.5 sm:pb-8">
            <p className="t-lead">
              {right} of {total} right first time.{" "}
              {over === "failed-test"
                ? `It takes ${TEST_PASS} to skip the cards.`
                : right / total >= 0.6
                  ? `You can now ${run.promise}.`
                  : "A hard one. Go through it once more tomorrow."}
            </p>
            {over !== "failed-test" && missed.length > 0 && (
              <div className="mt-5">
                <p className="t-label font-bold">{storageAvailable() ? "These will come back:" : "You missed these:"}</p>
                <ul className="mt-1">
                  {missed.map((m) => (
                    <li key={m} className="border-b border-rule py-1.5">
                      {m}
                    </li>
                  ))}
                </ul>
              </div>
            )}
            {over === "failed-test" ? (
              <div className="mt-6">
                <button type="button" onClick={onCards} className="btn btn-primary">
                  Start the cards
                </button>
              </div>
            ) : (
              <NextStep week={week} progress={progress}>
                <a href="/" className="btn btn-quiet">
                  Back to the week
                </a>
              </NextStep>
            )}
          </div>
        </article>
        {over !== "failed-test" && (
          <p className="t-small mt-6 flex flex-wrap gap-x-5 gap-y-2 text-ink-2">
            <button type="button" onClick={onCards} className="link">
              Do this run again
            </button>
            {lesson && (
              <a className="link" href={lesson.href}>
                The long version: {lesson.title}
              </a>
            )}
          </p>
        )}
      </Stage>
    </>
  );
}
