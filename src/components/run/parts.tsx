import { useState, type ReactNode, type Ref } from "react";
import { storageAvailable } from "@/lib/progress";
import { aboutOption, markClues, splitExplanation } from "@/lib/run";
import type { Question } from "@/lib/types";

// The pieces a run and a checkpoint share: the bar across the top, the question,
// and its options.

const ISSUES = "https://github.com/Abdalla-Eldoumani/cloud-practitioner-prep/issues/new";

// **word** in a card's text marks a term worth remembering.
export function Rich({ text }: { text: string }) {
  return text.split("**").map((part, i) => (i % 2 ? <b key={i}>{part}</b> : part));
}

export function Stem({ question, clues }: { question: Question; clues?: readonly string[] }) {
  if (!clues) return <p className="t-stem">{question.stem}</p>;
  return (
    <p className="t-stem">
      {markClues(question.stem, clues).map((part, i) =>
        part.clue ? (
          <mark key={i} className="clue" style={{ animationDelay: `${120 + i * 90}ms` }}>
            {part.text}
          </mark>
        ) : (
          part.text
        ),
      )}
    </p>
  );
}

const Tick = () => (
  <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="m2.5 7.5 3 3 6-7" />
  </svg>
);
const Cross = () => (
  <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" aria-hidden="true">
    <path d="m2 2 8 8M10 2l-8 8" />
  </svg>
);

interface OptionsProps {
  question: Pick<Question, "options" | "correct" | "type">;
  order: readonly string[];
  picked: readonly string[];
  // Show which options were right. Until then they can be picked.
  revealed: boolean;
  onPick: (id: string) => void;
}

const KEY = "grid size-[1.625rem] shrink-0 place-items-center rounded-[5px] border-[1.5px] font-display text-[0.875rem] font-bold leading-none";

export function Options({ question, order, picked, revealed, onPick }: OptionsProps) {
  const many = question.type === "multi";
  return (
    <ul className="mt-5 grid gap-2.5 short:mt-3.5 short:gap-2" role={many ? "group" : "radiogroup"} aria-label="Answers">
      {order.map((id, i) => {
        const option = question.options.find((o) => o.id === id)!;
        const chosen = picked.includes(id);
        const right = revealed && question.correct.includes(id);
        const wrong = revealed && chosen && !right;
        const note = right ? (chosen ? "Right" : "The answer") : wrong ? "Your pick" : null;
        const row = right
          ? "border-ok-line bg-ok-fill"
          : wrong
            ? "border-err-line bg-err-fill"
            : chosen
              ? "border-ink-1 shadow-[inset_0_0_0_1px_var(--ink-1)]"
              : revealed
                ? "border-line-1 text-ink-3"
                : "border-line-2 hover:border-ink-1";
        const key = right
          ? "border-ok bg-ok text-paper"
          : wrong
            ? "border-err bg-err text-paper"
            : chosen
              ? "border-ink-1 bg-ink-1 text-paper"
              : "border-line-2 text-ink-2";
        return (
          <li key={id} role="presentation" className={revealed && !right && !wrong ? "answer-other" : undefined}>
            <button
              type="button"
              role={many ? "checkbox" : "radio"}
              aria-checked={chosen}
              aria-disabled={revealed || undefined}
              onClick={() => !revealed && onPick(id)}
              className={`relative flex w-full items-center gap-3.5 rounded-[7px] border-[1.5px] px-3.5 py-3 text-left leading-snug short:py-2.5 transition-colors ${revealed ? "cursor-default" : ""} ${row}`}
            >
              <span className={`${KEY} ${key}`}>{right ? <Tick /> : wrong ? <Cross /> : i + 1}</span>
              <span className="flex-1">{option.text}</span>
              {/* On the border, so the answer does not wrap anew when this appears. */}
              {note && (
                <span
                  className={`absolute -top-[0.8rem] right-3 rounded-[4px] px-2 font-display text-[0.875rem] font-bold leading-[1.4rem] text-paper ${right ? "bg-ok" : "bg-err"}`}
                >
                  {note}
                </span>
              )}
            </button>
          </li>
        );
      })}
    </ul>
  );
}

// Scrolls just enough to show something that opened below the edge of the screen.
export function bringUp(el: Element | null) {
  const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  el?.scrollIntoView({ block: "nearest", behavior: calm ? "auto" : "smooth" });
}

const MONTH = new Intl.DateTimeFormat("en-US", { month: "long", year: "numeric", timeZone: "UTC" });

// What stands under an answered question: why your pick is wrong and the right answer right,
// the rest on request, and the way out to AWS.
interface WhyProps {
  ref?: Ref<HTMLParagraphElement>;
  question: Question;
  picked?: readonly string[];
  // Offered after a right answer, for when it was a guess.
  onGuess?: () => void;
  children?: ReactNode;
}

export function Why({ ref, question, picked = [], onGuess, children }: WhyProps) {
  const [why, rest] = splitExplanation(question.explanation);
  const wrong = picked.filter((id) => !question.correct.includes(id));
  const about = wrong.flatMap((id) => aboutOption(question, id) ?? []);
  // Not when the answer below says it already.
  const yours = [...new Set(about.map((a) => a.sentence))].filter((sentence) => !why.includes(sentence));
  const unexplained = wrong.length > about.length;
  const [guessed, setGuessed] = useState(false);
  const report = `${ISSUES}?title=${encodeURIComponent(`Mistake in ${question.id}`)}`;
  return (
    <>
      {yours.map((sentence) => (
        <p key={sentence} className="mb-2">
          <b className="text-err">Your pick.</b>{" "}
          {markClues(sentence, about.flatMap((a) => (a.sentence === sentence && a.part) || [])).map((piece, i) =>
            piece.clue ? <b key={i}>{piece.text}</b> : piece.text,
          )}
        </p>
      ))}
      <p ref={ref}>
        {yours.length > 0 && <b className="text-ok">The answer.</b>} {why}
      </p>
      <div className="t-small mt-4 flex flex-wrap items-baseline short:mt-2.5 gap-x-5 gap-y-2 text-ink-2">
        {rest && (
          <details
            open={unexplained || undefined}
            className="open:basis-full"
            // One that opens by itself would drag a page of results down to it.
            onToggle={(e) => !unexplained && e.currentTarget.open && bringUp(e.currentTarget)}
          >
            <summary className="link inline">Why the others are wrong</summary>
            <p className="pt-2 text-[1.0625rem] leading-normal text-ink-1">{rest}</p>
          </details>
        )}
        {onGuess &&
          (guessed ? (
            <span role="status">It will come back.</span>
          ) : (
            <button
              type="button"
              className="link"
              onClick={() => {
                setGuessed(true);
                onGuess();
              }}
            >
              I guessed. Ask me again another day
            </button>
          ))}
        {children}
        <a className="link" href={question.reference.url} rel="noopener" target="_blank">
          AWS on this, checked {MONTH.format(new Date(question.lastVerified))}
        </a>
        <a className="link" href={report} rel="noopener" target="_blank">
          Report a mistake
        </a>
      </div>
    </>
  );
}

export function NotSaved() {
  if (storageAvailable()) return null;
  return (
    <p className="mb-5 rounded-[7px] bg-flag-fill px-4 py-3">
      This browser does not let the site save anything, so your progress is gone when you leave this page.
    </p>
  );
}

export type Mark = "right" | "missed" | "answered" | "open";

interface Steps {
  marks: readonly Mark[];
  at: number;
  noun: string;
  canShow: (at: number) => boolean;
  onShow: (at: number) => void;
}

const MARK_LABEL: Record<Mark, string> = {
  right: "right",
  missed: "missed",
  answered: "answered",
  open: "not answered yet",
};

// The bar holds the way out, the title, and one small card for every step. The
// small cards are buttons, so any card you have seen is one tap away.
export function StageBar({ title, steps }: { title: string; steps?: Steps }) {
  return (
    <header className="stage-bar flex flex-wrap items-center gap-x-3 gap-y-2 px-3 pt-3 sm:px-6 sm:pt-4 short:pt-1.5">
      <a
        href="/"
        aria-label="Leave. Your place is kept."
        title="Leave. Your place is kept."
        className="grid size-11 place-items-center rounded-control hover:bg-ink-1/10"
      >
        <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true">
          <path d="m3 3 12 12M15 3 3 15" />
        </svg>
      </a>
      <p className="t-label mr-auto font-bold">{title}</p>
      {steps && (
        <ol className="flex w-full gap-1 px-1 sm:w-auto sm:gap-[5px] sm:px-0">
          {steps.marks.map((mark, i) => (
            <li key={i} className="flex-1 sm:flex-none">
              <button
                type="button"
                disabled={!steps.canShow(i)}
                aria-current={i === steps.at ? "step" : undefined}
                aria-label={`${steps.noun} ${i + 1} of ${steps.marks.length}, ${MARK_LABEL[mark]}`}
                onClick={() => steps.onShow(i)}
                className="group block w-full py-2.5 disabled:cursor-default sm:w-[1.875rem]"
              >
                <span className={`step-mark step-${mark}`} />
              </button>
            </li>
          ))}
        </ol>
      )}
    </header>
  );
}

export function Stage({ children }: { children: ReactNode }) {
  return (
    <div className="flex flex-1 flex-col items-center px-3 pb-10 pt-4 sm:px-6 sm:pt-7 short:pb-3 short:pt-2">
      <div className="w-full max-w-[42.5rem]">{children}</div>
    </div>
  );
}

// While the questions are on their way, and when they did not arrive.
export function Waiting({ title, failed, retry }: { title: string; failed: boolean; retry: () => void }) {
  return (
    <>
      <StageBar title={title} />
      <Stage>
        <div className="card card-outlined px-5 py-7 sm:px-8.5">
          {failed ? (
            <>
              <p className="t-stem">The questions did not load.</p>
              <p className="mt-2">Check your connection, then try again.</p>
              <button type="button" onClick={retry} className="btn btn-primary mt-5">
                Try again
              </button>
            </>
          ) : (
            <p role="status">Shuffling the questions.</p>
          )}
        </div>
      </Stage>
    </>
  );
}
