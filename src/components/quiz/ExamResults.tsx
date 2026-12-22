import { useEffect, useRef } from "react";
import { useStore } from "@nanostores/react";
import type { LoadedBank } from "@/lib/bank";
import { domainName } from "@/lib/constants";
import type { SavedExam } from "@/lib/exam-save";
import type { WeekCard } from "@/lib/plan";
import { isAnswerCorrect, mockTrend } from "@/lib/scoring";
import { $progress } from "@/lib/store";
import type { AttemptResult, Readiness } from "@/lib/types";
import AnswerList from "@/components/run/AnswerList";
import NextStep from "@/components/run/NextStep";
import { Stage, StageBar } from "@/components/run/parts";

interface Props {
  exam: SavedExam;
  result: AttemptResult;
  bank: LoadedBank;
  week: WeekCard[];
  onAgain: () => void;
}

const VERDICT: Record<Readiness, string> = {
  "exam-ready": "Do that once more and book the exam.",
  "on-track": "Close. Go over what you missed, then take another one.",
  building: "Not yet. Start with the lowest bar below.",
  "not-ready": "Too early. Go through the runs of your weakest part again before the next one.",
};

export default function ExamResults({ exam, result, bank, week, onAgain }: Props) {
  const progress = useStore($progress);
  const heading = useRef<HTMLHeadingElement>(null);
  useEffect(() => heading.current?.focus({ preventScroll: true }), []);

  const answers = exam.questionIds.map((id) => ({
    question: bank.byId[id],
    order: exam.optionOrder[id],
    picked: exam.answers[id] ?? [],
  }));
  const missed = answers.filter((a) => !isAnswerCorrect(a.question, a.picked));
  const right = answers.filter((a) => isAnswerCorrect(a.question, a.picked));

  const minutes = Math.max(1, Math.round(result.durationSeconds / 60));
  const before = mockTrend(progress.attempts).at(-2);
  const twice = result.readiness === "exam-ready" && (before?.percent ?? 0) >= 85;

  // The runs that teach the most of what went wrong.
  const runs = new Map<string, { title: string; count: number }>();
  for (const { question } of missed) {
    const run = bank.taughtBy[question.id];
    if (run) runs.set(run.slug, { title: run.title, count: (runs.get(run.slug)?.count ?? 0) + 1 });
  }
  const behind = [...runs].sort((a, b) => b[1].count - a[1].count).slice(0, 5);
  const started = Object.keys(progress.runs ?? {}).length > 0;
  const ahead = [...runs].filter(([slug]) => started && !progress.runs?.[slug]?.doneAt);
  const early = ahead.reduce((n, [, { count }]) => n + count, 0);

  return (
    <>
      <StageBar title="Full mock exam" />
      <Stage>
        <article className="card card-outlined deal">
          <h1 ref={heading} tabIndex={-1} className="card-title">
            {result.percent} percent
          </h1>
          <div className="px-5 pb-7 pt-5 sm:px-8.5 sm:pb-8">
            <p className="t-lead">
              {result.correct} of {result.total} right in {minutes === 1 ? "a minute" : `${minutes} minutes`}.{" "}
              {twice ? "That is 85 or more twice in a row. Book the exam." : VERDICT[result.readiness]}
            </p>

            <ul className="mt-6 grid gap-4">
              {result.byDomain
                .filter((d) => d.total > 0)
                .map((d) => (
                  <li key={d.domain} data-domain={d.domain}>
                    <p className="flex justify-between gap-4">
                      <span>{domainName(d.domain)}</span>
                      <span className="shrink-0 tabular-nums">
                        {d.correct} of {d.total}
                      </span>
                    </p>
                    <div className="mt-1 h-3.5 overflow-hidden rounded-[3px] bg-ground-3">
                      <div className="h-full bg-domain" style={{ width: `${d.percent}%` }} />
                    </div>
                  </li>
                ))}
            </ul>

            {early > 0 && (
              <p className="mt-5 text-ink-2">
                {early} of the ones you missed {early === 1 ? "comes" : "come"} from runs you have not done yet.
              </p>
            )}

            {behind.length > 0 && (
              <div className="mt-7">
                <p className="t-label font-bold">The runs behind most of your misses</p>
                <ul className="mt-2.5 flex flex-wrap gap-2">
                  {behind.map(([slug, { title }]) => (
                    <li key={slug}>
                      <a href={`/run/${slug}`} className="btn btn-secondary min-h-11 px-4 text-base">
                        {title}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <NextStep week={week} progress={progress}>
              <a href="/" className="btn btn-quiet">
                Back to the week
              </a>
            </NextStep>
          </div>
        </article>
        <p className="t-small mt-6 max-w-[38rem] text-ink-2">
          This is a plain percentage. AWS reports a score from 100 to 1,000 and does not say how answers turn into it,
          so aim for 85 here to have room to spare.{" "}
          <button type="button" className="link" onClick={onAgain}>
            Take another exam
          </button>
        </p>

        {missed.length > 0 && (
          <section className="mt-12">
            <h2 className="t-title mb-4">The {missed.length === 1 ? "one" : missed.length} you missed</h2>
            <AnswerList answers={missed} clues={bank.clues} taughtBy={bank.taughtBy} />
          </section>
        )}
        {right.length > 0 && (
          <details className="mt-10">
            <summary className="t-sub">The {right.length} you got right</summary>
            <div className="mt-4">
              <AnswerList answers={right} clues={bank.clues} taughtBy={bank.taughtBy} />
            </div>
          </details>
        )}
      </Stage>
    </>
  );
}
