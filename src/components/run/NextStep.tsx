import { WARM_UP_SIZE, finishedKeys, inARow, nextUp, type WeekCard } from "@/lib/plan";
import type { ProgressState } from "@/lib/types";
import { NotSaved } from "./parts";

// Four runs is half an hour of new material. Every fourth one ends with a break.
const REST_AFTER = 4;

interface Props {
  week: readonly WeekCard[];
  progress: ProgressState;
  // Takes the main button when something else should come before the next step.
  first?: { href: string; label: string };
  // Shown beside the main button.
  children?: React.ReactNode;
}

// What to do now that something is finished, and a word about rest when it is due.
export default function NextStep({ week, progress, first, children }: Props) {
  const next = nextUp(week, progress);
  const row = inARow(progress.runs);
  const left = week.filter((s) => s.kind !== "mock").length - finishedKeys(week, progress).size;

  const [href, label, about] =
    next.kind === "finished"
      ? next.ready
        ? ["/exam-day", "Get ready for the exam", "You have done the whole week."]
        : ["/practice/drill", "Practice your weak spots", "Book when two mock exams in a row are at 85 or more."]
      : next.kind === "warm-up"
        ? [`/practice/review#warm-up`, `Go over ${next.count} you missed`, `At most ${WARM_UP_SIZE} at a time.`]
        : [
            next.step.href,
            next.step.kind === "run" ? `Next: ${next.step.title}` : `Next: ${next.step.title.toLowerCase()}`,
            `About ${next.step.minutes} minutes.`,
          ];

  return (
    <div className="mt-6">
      <NotSaved />
      {row > 0 && row % REST_AFTER === 0 && (
        <p className="mb-5 rounded-[7px] bg-flag-fill px-4 py-3">
          <b>That&apos;s {row} in a row.</b> Stand up and walk about for five minutes. You will remember
          more of it.
        </p>
      )}
      <div className="flex flex-wrap items-center gap-x-2 gap-y-3">
        {first && (
          <a href={first.href} className="btn btn-primary">
            {first.label}
          </a>
        )}
        {first?.href !== href && (
          <a href={href} className={`btn ${first ? "btn-quiet" : "btn-primary"}`}>
            {label}
          </a>
        )}
        {children}
      </div>
      <p className="t-small mt-3 text-ink-2">
        {!first && about} {left > 0 && next.kind !== "finished" && `${left} short ones left in the week.`}
      </p>
    </div>
  );
}
