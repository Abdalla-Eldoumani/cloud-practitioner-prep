import { useEffect, useState } from "react";
import { useStore } from "@nanostores/react";
import { WEEK } from "@/data/week";
import { domainName } from "@/lib/constants";
import { DRILL_MIN_SEEN } from "@/lib/exam";
import { finishedKeys, type WeekCard } from "@/lib/plan";
import { storageAvailable } from "@/lib/progress";
import { EXAM_READY_PERCENT, MIN_DOMAIN_SAMPLE, computeReadiness } from "@/lib/readiness";
import { mockTrend } from "@/lib/scoring";
import { $progress } from "@/lib/store";
import { rankWeakTopics } from "@/lib/topics";
import type { AttemptSummary, Question } from "@/lib/types";
import NextStep from "@/components/run/NextStep";

interface Props {
  week: WeekCard[];
  // One entry per topic, which is all it takes to say which domain an answer
  // belongs to.
  topics: Pick<Question, "topic" | "domain">[];
}

const DAY = new Intl.DateTimeFormat("en", { month: "short", day: "numeric" });

// Where you stand, in one sentence. It only says ready when the last two mocks and
// every domain say so.
function verdict(mocks: readonly AttemptSummary[], ready: boolean, done: number): string {
  const [last, before] = mocks.slice(-2).reverse();
  if (!last) {
    return done === 0
      ? "Nothing yet. Do the first run and come back."
      : "On your way. The first mock exam will tell you more than anything on this page.";
  }
  const good = (a?: AttemptSummary) => a !== undefined && a.percent >= EXAM_READY_PERCENT;
  if (good(last) && good(before)) {
    return ready
      ? "You are ready. Book the exam."
      : "Your mock scores say you are ready. Before you book, do ten questions on any part below with a short bar or few answers.";
  }
  if (good(last)) return "One more mock exam like the last one and you are ready.";
  return `Not yet. Your last mock was ${last.percent} percent, and ${EXAM_READY_PERCENT} twice in a row is the mark to book on.`;
}

export default function ProgressDashboard({ week, topics }: Props) {
  const progress = useStore($progress);
  // All of this lives in the browser, so there is nothing to draw before then.
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  if (!mounted) return <div className="min-h-screen" />;

  const done = finishedKeys(week, progress);
  const mocks = mockTrend(progress.attempts);
  const readiness = computeReadiness(progress, topics);
  const weak = rankWeakTopics(progress.topicStats, { minSeen: DRILL_MIN_SEEN })
    .filter((t) => t.accuracy < 0.8)
    .slice(0, 6);

  return (
    <>
      {!storageAvailable() && (
        <p className="mb-6 rounded-card bg-flag-fill px-4 py-3">
          This browser does not let the site save anything, so your progress is gone when you close the page.
        </p>
      )}
      <p className="t-lead max-w-[42rem]">{verdict(mocks, readiness.overallReady, done.size)}</p>
      <NextStep week={week} progress={progress} />

      <section className="mt-12">
        <h2 className="t-title">The week</h2>
        <p className="mt-1 text-ink-2">
          {done.size} of {week.length} done
        </p>
        <ul className="mt-4 grid max-w-[32rem] gap-2.5">
          {WEEK.map(({ day }) => {
            const steps = week.filter((s) => s.day === day);
            const finished = steps.filter((s) => done.has(s.key)).length;
            return (
              <li key={day} className="grid grid-cols-[3.5rem_1fr_3.5rem] items-center gap-3">
                <span className="t-label">Day {day}</span>
                <span aria-hidden="true" className="flex gap-1">
                  {steps.map((s) => (
                    <span
                      key={s.key}
                      data-domain={s.domain}
                      className={`h-5 max-w-8 flex-1 rounded-[2px] border-2 ${
                        done.has(s.key)
                          ? `border-ink-1 ${s.domain ? "bg-domain-card" : "bg-ink-1"}`
                          : "border-line-2"
                      }`}
                    />
                  ))}
                </span>
                <span className="t-small text-right tabular-nums text-ink-2">
                  {finished} of {steps.length}
                </span>
              </li>
            );
          })}
        </ul>
      </section>

      <div className="mt-14 grid gap-x-16 gap-y-12 lg:grid-cols-2">
        <section>
          <h2 className="t-title">Mock exams</h2>
          {mocks.length === 0 ? (
            <p className="mt-2 text-ink-2">
              None yet. The first is at the end of day 5.{" "}
              <a className="link" href="/practice/exam">
                Take one now
              </a>
            </p>
          ) : (
            <Mocks mocks={mocks.slice(-8)} />
          )}
        </section>

        <section>
          <h2 className="t-title">The four parts of the exam</h2>
          <p className="mt-1 text-ink-2">
            Right answers in checkpoints, practice, and mock exams. The runs don&apos;t count here, because you read the card
            a moment before.
          </p>
          <ul className="mt-5 grid gap-4">
            {readiness.byDomain.map((d) => (
              <li key={d.domain} data-domain={d.domain}>
                <p className="flex justify-between gap-4">
                  <span>{domainName(d.domain)}</span>
                  <span className="shrink-0 tabular-nums">
                    {d.seen === 0
                      ? "no answers yet"
                      : d.seen < MIN_DOMAIN_SAMPLE
                        ? `${d.correct} of ${d.seen}, too few to tell`
                        : `${d.percent} percent of ${d.seen}`}
                  </span>
                </p>
                <div className="mt-1 h-3.5 overflow-hidden rounded-[3px] bg-ground-3">
                  <div
                    className={`h-full bg-domain ${d.seen < MIN_DOMAIN_SAMPLE ? "opacity-35" : ""}`}
                    style={{ width: `${d.percent}%` }}
                  />
                </div>
              </li>
            ))}
          </ul>
        </section>
      </div>

      {weak.length > 0 && (
        <section className="mt-14">
          <h2 className="t-title">What you miss most</h2>
          <ul className="mt-3 max-w-[46rem]">
            {weak.map((t) => (
              <li key={t.key} className="flex justify-between gap-6 border-b border-rule py-2">
                <span>{t.label}</span>
                <span className="shrink-0 tabular-nums text-ink-2">
                  {Math.round(t.accuracy * t.seen)} of {t.seen} right
                </span>
              </li>
            ))}
          </ul>
          <a href="/practice/drill" className="btn btn-secondary mt-5">
            Practice these
          </a>
        </section>
      )}
    </>
  );
}

// One bar for each exam, against the line you book on.
function Mocks({ mocks }: { mocks: readonly AttemptSummary[] }) {
  return (
    <div className="mt-5">
      <ol className="relative flex h-52 items-end gap-2 border-b-2 border-ink-1 sm:gap-3">
        <li aria-hidden="true" className="absolute inset-x-0 border-t-2 border-margin" style={{ bottom: `${EXAM_READY_PERCENT}%` }}>
          <span className="t-small absolute right-0 top-1 text-err">{EXAM_READY_PERCENT}</span>
        </li>
        {mocks.map((a) => (
          <li key={a.id} className="relative flex h-full max-w-16 flex-1 items-end">
            <div
              className={`flex w-full justify-center rounded-t-[3px] pt-1.5 font-display font-bold tabular-nums ${
                a.percent >= EXAM_READY_PERCENT ? "bg-ok text-paper" : "bg-ink-1 text-ink-inverse"
              }`}
              style={{ height: `${Math.max(a.percent, 14)}%` }}
            >
              {a.percent}
              <span className="sr-only"> percent on {DAY.format(a.finishedAt)}</span>
            </div>
          </li>
        ))}
      </ol>
      <div aria-hidden="true" className="mt-1.5 flex gap-2 sm:gap-3">
        {mocks.map((a) => (
          <span key={a.id} className="t-small max-w-16 flex-1 text-center text-ink-2">
            {DAY.format(a.finishedAt)}
          </span>
        ))}
      </div>
    </div>
  );
}
