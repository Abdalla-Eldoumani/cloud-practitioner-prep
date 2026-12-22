// Checks saving progress to a file and loading it again. The file can have been edited or
// come from anywhere, so loading must never throw and never wipe what is there.
//
// What fails:
//   round-trip          progress that comes back different from what was saved
//   untrusted-rejected  a file that is not progress and is accepted, or throws
//   foreign-upgrades    progress from version 1 that loses its history
//   safe-default-shape  a refused file that still hands back something to load
//
// Run with `npm run check:progress-io`.

import { exportProgress, importProgress } from "../src/lib/progress-io";
import { defaultProgress } from "../src/lib/progress";
import type { ProgressState } from "../src/lib/types";

class Reporter {
  private failures = new Map<string, string[]>();

  fail(rule: string, detail: string): void {
    if (!this.failures.has(rule)) this.failures.set(rule, []);
    this.failures.get(rule)!.push(detail);
  }

  hasFailures(): boolean {
    return this.failures.size > 0;
  }

  print(): void {
    if (this.failures.size === 0) {
      console.log("\nPASS: progress export/import round-trips losslessly (including reviewSchedule), untrusted/corrupt input is rejected without throwing, and a v1 blob upgrades to version 2.");
      return;
    }
    let total = 0;
    console.error("\nFAIL: progress export/import violations:");
    for (const [rule, items] of this.failures) {
      total += items.length;
      console.error(`  [${rule}] ${items.length}`);
      for (const d of items) console.error(`      - ${d}`);
    }
    console.error(`\n${total} violation(s) across ${this.failures.size} rule(s).`);
  }
}

// Compares plain JSON, whatever order the keys are in.
function deepEqual(a: unknown, b: unknown): boolean {
  if (a === b) return true;
  if (typeof a !== typeof b) return false;
  if (a === null || b === null) return a === b;
  if (Array.isArray(a) || Array.isArray(b)) {
    if (!Array.isArray(a) || !Array.isArray(b)) return false;
    if (a.length !== b.length) return false;
    return a.every((v, i) => deepEqual(v, b[i]));
  }
  if (typeof a === "object" && typeof b === "object") {
    const ao = a as Record<string, unknown>;
    const bo = b as Record<string, unknown>;
    const ak = Object.keys(ao).sort();
    const bk = Object.keys(bo).sort();
    if (ak.length !== bk.length) return false;
    if (!ak.every((k, i) => k === bk[i])) return false;
    return ak.every((k) => deepEqual(ao[k], bo[k]));
  }
  return false;
}

function main(): void {
  const report = new Reporter();

  // ---- round-trip ----
  // Between them the two examples have something in every field.
  const stateA: ProgressState = {
    ...defaultProgress(),
    completedLessons: ["intro", "ec2-fundamentals"],
    flaggedQuestions: ["d2-shared-responsibility-01"],
    incorrectQuestions: ["d3-ec2-04", "d1-economics-02"],
    attempts: [
      { id: "a1", mode: "exam", domain: "all", percent: 72, total: 65, finishedAt: 111, durationSeconds: 5400 },
      { id: "a2", mode: "practice", domain: 3, percent: 80, total: 10, finishedAt: 222, durationSeconds: 600 },
    ],
    topicStats: {
      pricing: { topic: "Pricing", seen: 8, correct: 5, lastSeen: 333 },
      iam: { topic: "IAM", seen: 4, correct: 4, lastSeen: 444 },
    },
    flashcards: {
      known: ["service:amazon-ec2", "service:aws-kms"],
      learning: ["question:d2-iam-01"],
      lastSeen: { "service:amazon-ec2": 555 },
    },
  };
  const stateB: ProgressState = {
    ...defaultProgress(),
    incorrectQuestions: ["d4-pricing-07"],
    flaggedQuestions: ["d4-pricing-07", "d2-iam-03"],
    reviewSchedule: {
      "d4-pricing-07": { box: 0, due: 0, lastReviewed: 1000 },
      "d2-iam-03": { box: 2, due: 259200000, lastReviewed: 2000 },
    },
    runs: {
      "what-the-cloud-is": { doneAt: 3000, right: 8, total: 9 },
      "checkpoint-1": {
        open: { kind: "checkpoint", at: 1, steps: [{ ask: "d2-iam-03", order: ["b", "a"], picked: ["a"] }, { ask: "d4-pricing-07", order: ["a", "b"] }] },
      },
    },
  };

  for (const [label, state] of [["populated", stateA], ["review-schedule", stateB]] as const) {
    const snapshot = JSON.parse(JSON.stringify(state));
    let result;
    try {
      result = importProgress(exportProgress(state));
    } catch (err) {
      report.fail("round-trip", `importProgress(exportProgress(${label})) threw: ${(err as Error).message}`);
      continue;
    }
    if (!result.ok) {
      report.fail("round-trip", `a valid ${label} state must round-trip { ok: true }, got error "${result.error}"`);
      continue;
    }
    if (!deepEqual(result.state, snapshot)) {
      report.fail("round-trip", `a valid ${label} state must round-trip deep-equal to itself (lossless), including every field`);
    }
  }

  // ---- untrusted-rejected ----
  const rejectCases: Array<{ label: string; raw: string }> = [
    { label: "malformed JSON", raw: "{ not json" },
    { label: "JSON null", raw: "null" },
    { label: "a bare number", raw: "42" },
    { label: "a bare string", raw: '"a string"' },
    { label: "an empty object (no version)", raw: JSON.stringify({}) },
    { label: "an unknown version", raw: JSON.stringify({ version: 99 }) },
    { label: "an object with junk fields", raw: JSON.stringify({ version: 99, junk: true, nested: { x: [1, 2] } }) },
  ];
  for (const { label, raw } of rejectCases) {
    let result;
    try {
      result = importProgress(raw);
    } catch (err) {
      report.fail("untrusted-rejected", `importProgress(${label}) threw instead of returning { ok: false }: ${(err as Error).message}`);
      continue;
    }
    if (result.ok) {
      report.fail("untrusted-rejected", `importProgress(${label}) should be refused with { ok: false }, but it was accepted`);
      continue;
    }
    // ---- safe-default-shape ----
    if ("state" in result) {
      report.fail("safe-default-shape", `a rejected import (${label}) must not expose a state field the caller could misuse`);
    }
    if (typeof result.error !== "string" || result.error.length === 0) {
      report.fail("untrusted-rejected", `importProgress(${label}) must carry a non-empty error message`);
    }
  }

  // ---- foreign-upgrades ----
  const v1Raw = JSON.stringify({
    version: 1,
    completedLessons: ["intro"],
    flaggedQuestions: ["d2-x-01"],
    incorrectQuestions: ["d3-y-02", "d1-z-03"],
    attempts: [{ id: "old", mode: "practice", domain: 1, percent: 60, total: 10, finishedAt: 9, durationSeconds: 120 }],
  });
  let v1Result;
  try {
    v1Result = importProgress(v1Raw);
  } catch (err) {
    report.fail("foreign-upgrades", `importProgress(a v1 blob) threw: ${(err as Error).message}`);
    v1Result = undefined;
  }
  if (v1Result) {
    if (!v1Result.ok) {
      report.fail("foreign-upgrades", `a v1 blob must import { ok: true } (upgraded), got error "${v1Result.error}"`);
    } else {
      if (v1Result.state.version !== 2) {
        report.fail("foreign-upgrades", `an imported v1 blob must be upgraded to version 2, got ${v1Result.state.version}`);
      }
      if (!deepEqual(v1Result.state.incorrectQuestions, ["d3-y-02", "d1-z-03"]) || !deepEqual(v1Result.state.flaggedQuestions, ["d2-x-01"])) {
        report.fail("foreign-upgrades", `an imported v1 blob must not lose its flagged / missed history on upgrade`);
      }
      if (!deepEqual(v1Result.state.completedLessons, ["intro"])) {
        report.fail("foreign-upgrades", `an imported v1 blob must not lose its completedLessons on upgrade`);
      }
    }
  }

  console.log("Progress export/import: exercised exportProgress / importProgress against round-trip, untrusted, and v1 blobs.");
  report.print();
  process.exit(report.hasFailures() ? 1 : 0);
}

main();
