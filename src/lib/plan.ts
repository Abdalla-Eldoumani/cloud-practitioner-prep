// What to do next. The whole week is one list of steps, so the answer is the
// first one that is not finished, with two things allowed to jump the queue: a
// run you left half way, and yesterday's mistakes.

import { CHECKPOINT_DAYS, WEEK, checkpointKey } from "@/data/week";
import type { ProgressState, Run } from "./types";
import { isAnswered } from "./run";
import { dueToday } from "./review";

export interface PlanStep {
  kind: "run" | "checkpoint" | "mock";
  day: number;
  key: string; // the run's slug, "checkpoint-3", or "mock-2"
}

export type Next =
  | { kind: "carry-on"; step: PlanStep }
  | { kind: "warm-up"; count: number }
  | { kind: "step"; step: PlanStep }
  | { kind: "finished" };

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
    ...Array.from({ length: mocks }, (): PlanStep => ({ kind: "mock", day, key: `mock-${++mock}` })),
  ]);
}

// A mock only counts if it was taken after the first run was finished. Someone
// starting the week again should not have last spring's scores tick it off.
export function finishedKeys(
  steps: readonly PlanStep[],
  progress: Pick<ProgressState, "runs" | "attempts">,
): Set<string> {
  const records = progress.runs ?? {};
  const done = new Set(
    steps.filter((s) => s.kind !== "mock" && records[s.key]?.doneAt).map((s) => s.key),
  );
  const started = Math.min(
    ...steps.filter((s) => s.kind === "run").map((s) => records[s.key]?.doneAt ?? Infinity),
  );
  const mocks = progress.attempts.filter((a) => a.mode === "exam" && a.finishedAt > started);
  steps
    .filter((s) => s.kind === "mock")
    .slice(0, mocks.length)
    .forEach((s) => done.add(s.key));
  return done;
}

export function nextUp(
  steps: readonly PlanStep[],
  progress: ProgressState,
  now = Date.now(),
): Next {
  const records = progress.runs ?? {};
  const halfway = steps.find((s) => records[s.key]?.open?.steps?.some(isAnswered));
  if (halfway) return { kind: "carry-on", step: halfway };

  const done = finishedKeys(steps, progress);
  if (done.size > 0) {
    const mistakes = new Set([...progress.incorrectQuestions, ...progress.flaggedQuestions]);
    const due = dueToday([...mistakes], progress.reviewSchedule ?? {}, now);
    if (due.length >= WARM_UP_FROM) {
      return { kind: "warm-up", count: Math.min(due.length, WARM_UP_SIZE) };
    }
  }

  const step = steps.find((s) => !done.has(s.key));
  return step ? { kind: "step", step } : { kind: "finished" };
}
