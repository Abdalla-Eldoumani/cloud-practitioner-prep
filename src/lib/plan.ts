// What to do next. The whole week is one list of steps, so the answer is the
// first one that is not finished, with two things allowed to jump the queue: a
// run you left half way, and yesterday's mistakes.

import { CHECKPOINT_DAYS, WEEK, checkpointKey } from "@/data/week";
import type { AttemptSummary, Domain, ProgressState, Run } from "./types";
import { CHECKPOINT_SIZE, isAnswered, runMinutes, type Bank } from "./run";
import { dueToday } from "./review";
import { EXAM } from "./constants";
import { EXAM_READY_PERCENT } from "./readiness";

export interface PlanStep {
  kind: "run" | "checkpoint" | "mock";
  day: number;
  key: string; // the run's slug, "checkpoint-3", or "mock-2"
}

// A step with everything a page needs to show it as a card.
export interface WeekCard extends PlanStep {
  title: string;
  href: string;
  minutes: number;
  domain?: Domain;
  promise?: string;
  note?: string; // a mock's own line
}

export type Next<S extends PlanStep = PlanStep> =
  | { kind: "carry-on"; step: S }
  | { kind: "warm-up"; count: number }
  | { kind: "step"; step: S }
  // The week is over. Ready means the last two mocks were good enough to book on.
  | { kind: "finished"; ready: boolean };

// Fewer than this many old mistakes are not worth a detour.
const WARM_UP_FROM = 3;
export const WARM_UP_SIZE = 10;

export function weekSteps(runs: readonly Pick<Run, "slug" | "day">[]): PlanStep[] {
  let mock = 0;
  return WEEK.flatMap(({ day, mocks }) => [
    ...runs.filter((r) => r.day === day).map((r): PlanStep => ({ kind: "run", day, key: r.slug })),
    ...CHECKPOINT_DAYS.filter((d) => d === day).map(
      (d): PlanStep => ({ kind: "checkpoint", day, key: checkpointKey(d) }),
    ),
    ...mocks.map((): PlanStep => ({ kind: "mock", day, key: `mock-${++mock}` })),
  ]);
}

export function weekCards(runs: readonly Run[], bank: Bank): WeekCard[] {
  const notes = WEEK.flatMap((d) => d.mocks);
  return weekSteps(runs).map((step): WeekCard => {
    if (step.kind === "checkpoint") {
      return { ...step, title: "Checkpoint", href: `/checkpoint/${step.day}`, minutes: CHECKPOINT_SIZE };
    }
    if (step.kind === "mock") {
      const minutes = EXAM.timeLimitSeconds / 60;
      return { ...step, title: "Full mock exam", href: "/practice/exam", minutes, note: notes.shift() };
    }
    const run = runs.find((r) => r.slug === step.key)!;
    return {
      ...step,
      title: run.title,
      href: `/run/${run.slug}`,
      minutes: runMinutes(run, bank),
      domain: run.domain,
      promise: run.promise,
    };
  });
}

// The mocks of this week, oldest first. One taken before the first run was
// finished does not count: someone starting again should not have last spring's
// scores tick it off.
export function weekMocks(
  steps: readonly PlanStep[],
  progress: Pick<ProgressState, "runs" | "attempts">,
): AttemptSummary[] {
  const started = Math.min(
    ...steps.filter((s) => s.kind === "run").map((s) => progress.runs?.[s.key]?.doneAt ?? Infinity),
  );
  return progress.attempts
    .filter((a) => a.mode === "exam" && a.finishedAt > started)
    .sort((a, b) => a.finishedAt - b.finishedAt);
}

export function finishedKeys(
  steps: readonly PlanStep[],
  progress: Pick<ProgressState, "runs" | "attempts">,
): Set<string> {
  const records = progress.runs ?? {};
  const done = new Set(
    steps.filter((s) => s.kind !== "mock" && records[s.key]?.doneAt).map((s) => s.key),
  );
  steps
    .filter((s) => s.kind === "mock")
    .slice(0, weekMocks(steps, progress).length)
    .forEach((s) => done.add(s.key));
  return done;
}

export function nextUp<S extends PlanStep>(
  steps: readonly S[],
  progress: ProgressState,
  now = Date.now(),
): Next<S> {
  const records = progress.runs ?? {};
  const halfway = steps.find((s) => records[s.key]?.open?.steps?.some(isAnswered));
  if (halfway) return { kind: "carry-on", step: halfway };

  const done = finishedKeys(steps, progress);
  // One round of old mistakes a day. More of them would stand between you and the
  // new cards, and whatever is left over is still there tomorrow.
  const today = new Date(now).toDateString();
  const warm = progress.attempts.some(
    (a) => a.mode === "review" && new Date(a.finishedAt).toDateString() === today,
  );
  if (done.size > 0 && !warm) {
    const mistakes = new Set([...progress.incorrectQuestions, ...progress.flaggedQuestions]);
    const due = dueToday([...mistakes], progress.reviewSchedule ?? {}, now);
    if (due.length >= WARM_UP_FROM) {
      return { kind: "warm-up", count: Math.min(due.length, WARM_UP_SIZE) };
    }
  }

  const step = steps.find((s) => !done.has(s.key));
  if (step) return { kind: "step", step };
  const lastTwo = weekMocks(steps, progress).slice(-2);
  return { kind: "finished", ready: lastTwo.every((a) => a.percent >= EXAM_READY_PERCENT) };
}

// A longer pause than this starts the count again.
const PAUSE_MS = 20 * 60 * 1000;

// How many runs were finished one after another, up to now.
export function inARow(runs: ProgressState["runs"], now = Date.now()): number {
  const times = Object.values(runs ?? {})
    .flatMap((r) => r.doneAt ?? [])
    .sort((a, b) => b - a);
  const gap = times.findIndex((t, i) => (i === 0 ? now : times[i - 1]) - t > PAUSE_MS);
  return gap === -1 ? times.length : gap;
}
