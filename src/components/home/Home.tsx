import { useEffect, useState } from "react";
import { useStore } from "@nanostores/react";
import { WEEK } from "@/data/week";
import { EXAM } from "@/lib/constants";
import { finishedKeys, nextUp, weekMocks, type Next, type WeekCard } from "@/lib/plan";
import ResumeExamBanner from "@/components/quiz/ResumeExamBanner";
import { defaultProgress } from "@/lib/progress";
import { $progress } from "@/lib/store";
import type { AttemptSummary, Domain, ProgressState } from "@/lib/types";

// The top of the page takes the colour of what comes next. The colour is kept
// under this key so the next visit can paint it before any of this has loaded.
const STAGE_KEY = "ccp-prep:stage";

const length = (minutes: number) => {
  const h = Math.floor(minutes / 60);
  const m = Math.round((minutes % 60) / 5) * 5;
  if (h === 0) return `${minutes} min`;
  return m === 0 ? `${h} h` : m === 60 ? `${h + 1} h` : `${h} h ${m} min`;
};

const LIST = new Intl.ListFormat("en");
const COUNT = ["No", "One", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight", "Nine"];

function leftText(steps: readonly WeekCard[]): string {
  const things = steps.length === 1 ? "thing" : "things";
  const minutes = steps.reduce((n, s) => n + s.minutes, 0);
  const halves = Math.round(minutes / 30);
  const hours = halves < 4 ? "an hour" : COUNT[Math.floor(halves / 2)].toLowerCase();
  const about =
    minutes < 55
      ? `${Math.max(5, Math.round(minutes / 5) * 5)} minutes`
      : `${hours}${halves % 2 ? " and a half" : ""}${halves < 4 ? "" : " hours"}`;
  return `${COUNT[steps.length] ?? steps.length} ${things} left today, about ${about}.`;
}

export default function Home({ week }: { week: WeekCard[] }) {
  const stored = useStore($progress);
  const [ready, setReady] = useState(false);
  const progress = ready ? stored : defaultProgress();

  const next = nextUp(week, progress);
  const done = finishedKeys(week, progress);
  const upcoming = week.find((s) => !done.has(s.key));
  const domain = domainFor(week, next, upcoming);

  useEffect(() => {
    setReady(true);
    delete document.documentElement.dataset.resume;
  }, []);
  useEffect(() => {
    if (!ready) return;
    document.body.dataset.domain = String(domain);
    try {
      localStorage.setItem(STAGE_KEY, String(domain));
    } catch {
      // private mode: the next visit starts blue
    }
  }, [ready, domain]);

  const started = done.size > 0 || next.kind === "carry-on";
  const day = WEEK.find((d) => d.day === (next.kind === "carry-on" ? next.step.day : upcoming?.day));
  const mocks = weekMocks(week, progress);
  const leftToday = week.filter((s) => s.day === day?.day && !done.has(s.key));

  return (
    <>
      <section className="bg-domain-stage pb-14 pt-6 transition-colors duration-500 md:pb-20 md:pt-12">
        <ResumeExamBanner className="wrap mb-8" />
        <div className="wrap grid items-center gap-x-16 gap-y-9 lg:grid-cols-[1fr_30rem]">
          {started ? (
            <div>
              <h1 className="t-display">
                {day ? `Day ${day.day}. ${day.title}.` : "That's the week."}
              </h1>
              <p className="t-lead mt-4 max-w-[34rem]">
                {day ? `${day.about} ${leftText(leftToday)}` : "Every run, every checkpoint, and three mock exams."}
              </p>
              <p className="mt-2 text-ink-2">
                {done.size} of {week.length} done in all.
              </p>
            </div>
          ) : (
            <div>
              <h1 className="t-display max-w-[16ch]">
                Pass AWS Cloud Practitioner in a week.
              </h1>
              <p className="t-lead mt-5 max-w-[34rem]">
                My attention span is fried, so this comes in runs of nine minutes or less. Read a card, flip it,
                answer one question. Then the next card.
              </p>
              <p className="mt-2 text-ink-2">Abdalla, who is sitting this exam too</p>
            </div>
          )}
          <NextCard next={next} upcoming={upcoming} progress={progress} mocks={mocks} />
        </div>
      </section>

      <section className="wrap pb-20 pt-14 md:pt-18">
        <h2 className="t-title">The week</h2>
        {!started && (
          <p className="mt-2 max-w-[44rem] text-ink-2">
            {week.filter((s) => s.kind === "run").length} short runs, a checkpoint at the end of a day, and three full
            mock exams. Most days take an hour to an hour and a half. Days 5 and 7 have the mock exams in them, so
            keep three and a half hours free for those. Do everything in order, or start with the day you need.
          </p>
        )}
        {WEEK.map((d) => (
          <DayRow
            key={d.day}
            day={d.day}
            title={d.title}
            steps={week.filter((s) => s.day === d.day)}
            done={done}
            nextKey={next.kind === "step" || next.kind === "carry-on" ? next.step.key : undefined}
            progress={progress}
            mocks={mocks}
          />
        ))}

        <div className="mt-14 border-t border-line-1 pt-10">
          <h2 className="t-title">The exam itself</h2>
          <p className="mt-3 max-w-[44rem]">
            {EXAM.questionCount} questions in {EXAM.timeLimitSeconds / 60} minutes, for {EXAM.priceUsd} US dollars.
            You pass with {EXAM.passingScaledScore} out of 1,000. If you fail, you wait {EXAM.retakeWaitDays} days and
            pay again, so book it when your mock exams say you are ready: 85 percent or better, twice in a row.
          </p>
          <p className="mt-3">
            <a className="link" href="/exam-day">
              What happens on the day
            </a>
          </p>
        </div>
      </section>
    </>
  );
}

// Checkpoints and mocks mix domains, so they borrow the colour of the run before.
function domainFor(week: readonly WeekCard[], next: Next<WeekCard>, upcoming?: WeekCard): Domain {
  const step = next.kind === "carry-on" ? next.step : upcoming;
  const at = step ? week.indexOf(step) : week.length - 1;
  return week.slice(0, at + 1).findLast((s) => s.domain)?.domain ?? 1;
}

interface NextCardProps {
  next: Next<WeekCard>;
  upcoming?: WeekCard;
  progress: ProgressState;
  mocks: readonly AttemptSummary[];
}

function NextCard({ next, upcoming, progress, mocks }: NextCardProps) {
  let title = "";
  let about = "";
  let text = "";
  let button = "Start";
  let href = "/exam-day";
  let other: [href: string, label: string] | undefined;

  if (next.kind === "warm-up") {
    title = `First, ${next.count} you missed`;
    about = `${next.count} min`;
    text = "They were wrong last time. Get them right now and they stay away for longer.";
    button = "Go over them";
    href = "/practice/review#warm-up";
    if (upcoming) {
      other = [upcoming.href, `Skip to ${upcoming.kind === "run" ? upcoming.title : upcoming.title.toLowerCase()}`];
    }
  } else if (next.kind === "finished") {
    const scores = `Your last mock scores were ${LIST.format(mocks.slice(-3).map((a) => String(a.percent)))} percent.`;
    if (next.ready) {
      title = "Now book the exam";
      text = `${scores} That makes two in a row at 85 or more.`;
      button = "Get ready for the day";
    } else {
      title = "Don't book it yet";
      text = `${scores} Practice what you miss most, sleep on it, and take another one. Book when two in a row are at 85 or more.`;
      button = "Practice your weak spots";
      href = "/practice/drill";
      other = ["/practice/exam", "Take another mock exam"];
    }
  } else {
    const { step } = next;
    title = step.kind === "checkpoint" ? `Checkpoint for day ${step.day}` : step.title;
    about = step.kind === "run" ? `Day ${step.day}, ${step.minutes} min` : `${step.minutes} min`;
    href = step.href;
    text =
      step.kind === "run"
        ? `After this you can ${step.promise}.`
        : step.kind === "checkpoint"
          ? "Twelve questions with no cards and no hints. You see how you did at the end."
          : `${EXAM.questionCount} questions against the clock, like the real one. ${step.note}`;
    if (next.kind === "carry-on") {
      const open = progress.runs?.[step.key]?.open;
      const left = open ? open.steps.filter((s) => s.picked === undefined && s.misses === undefined).length : 0;
      text = left <= 1 ? "You stopped just before the end." : `You stopped part way. ${left} cards to go.`;
      button = "Carry on";
    } else if (step.kind === "mock") {
      button = "Open the exam";
    }
  }

  return (
    <div className="stack mb-4" style={{ "--ground": "var(--domain-stage)" } as React.CSSProperties}>
      <article className="card">
        <div className="card-title items-end justify-between gap-4 text-[1.5rem] sm:min-h-0 sm:px-7 sm:pt-6 sm:text-[1.75rem]">
          <h2>{title}</h2>
          {about && <p className="t-small shrink-0 pb-0.5 font-[600] tracking-normal text-ink-2">{about}</p>}
        </div>
        <div className="px-5 pb-6 pt-4 sm:px-7">
          <p className="t-lead">{text}</p>
          <div className="mt-5 flex flex-wrap items-center gap-1">
            <a href={href} className="btn btn-primary">
              {button}
            </a>
            {other && (
              <a href={other[0]} className="btn btn-quiet">
                {other[1]}
              </a>
            )}
          </div>
        </div>
      </article>
    </div>
  );
}

interface DayRowProps {
  day: number;
  title: string;
  steps: WeekCard[];
  done: ReadonlySet<string>;
  nextKey?: string;
  progress: ProgressState;
  mocks: readonly AttemptSummary[];
}

function DayRow({ day, title, steps, done, nextKey, progress, mocks }: DayRowProps) {
  const total = steps.reduce((n, s) => n + s.minutes, 0);
  return (
    <section aria-labelledby={`day-${day}`} className="mt-8 grid gap-x-7 gap-y-4 border-t border-line-1 pt-7 lg:grid-cols-[11.5rem_1fr]">
      <div className="flex items-baseline justify-between gap-4 lg:block">
        <h3 id={`day-${day}`} className="t-sub">
          Day {day}
        </h3>
        <p className="t-small text-right text-ink-2 lg:mt-1 lg:text-left">
          {title}
          <br />
          {length(total)}
        </p>
      </div>
      <ul className="grid grid-cols-2 gap-x-3 gap-y-4 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-5">
        {steps.map((step) => {
          const record = progress.runs?.[step.key];
          const finished = done.has(step.key);
          const foot = finished
            ? step.kind === "mock"
              ? `${mocks[Number(step.key.slice("mock-".length)) - 1].percent} percent`
              : `${record?.right} of ${record?.total} first time`
            : step.kind === "checkpoint"
              ? "12 questions"
              : `${step.minutes} min`;
          return (
            <li key={step.key} data-domain={step.domain}>
              <a
                href={step.href}
                className={`slip h-full min-h-27 ${step.domain ? "" : "slip-blank"} ${finished ? "slip-done" : ""} ${
                  step.key === nextKey ? "outline-3 outline-offset-3 outline-ink-1" : ""
                }`}
              >
                <span className={`t-label font-[680] ${finished ? "pr-7" : ""}`}>{step.title}</span>
                <span className="text-[0.875rem] leading-none text-ink-1/80">
                  {foot}
                  {finished && <span className="sr-only">, done</span>}
                </span>
              </a>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
