// Checks that progress saved by any version of the site still opens, through the same
// migrateProgress the site loads with. Losing somebody's history the week before their
// exam is the worst thing this site could do to them.
//
// What fails:
//   v1-no-loss      a list from version 1 loses an entry, or the saved copy is changed
//                   in place
//   v2-roundtrip    current progress comes back different
//   corrupt-default something that is not progress throws, or is taken for progress
//   wrong-kind      one value of the wrong kind spoils the rest
//   v2-missing-*    progress saved before a field existed comes back without it
//
// Run with `npm run check:migration`.

import { defaultProgress, migrateProgress } from "../src/lib/progress";
import type { AttemptSummary, ProgressState } from "../src/lib/types";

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
      console.log("\nPASS: a v1 blob upgrades to v2 with no data loss, a v2 blob round-trips, and a corrupt / absent input falls back to defaults without throwing.");
      return;
    }
    let total = 0;
    console.error("\nFAIL: migration safety violations:");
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

function attempt(id: string): AttemptSummary {
  return {
    id,
    mode: "practice",
    domain: 1,
    percent: 70,
    total: 10,
    finishedAt: 1,
    durationSeconds: 60,
  };
}

function main(): void {
  const report = new Reporter();

  // ---- v1-no-loss ----
  const v1CompletedLessons = ["intro", "ec2"];
  const v1FlaggedQuestions = ["d2-x-01"];
  const v1IncorrectQuestions = ["d3-y-02", "d1-z-03"];
  const v1Attempts = [attempt("a1"), attempt("a2")];
  const v1Blob = {
    version: 1,
    completedLessons: [...v1CompletedLessons],
    flaggedQuestions: [...v1FlaggedQuestions],
    incorrectQuestions: [...v1IncorrectQuestions],
    attempts: v1Attempts.map((a) => ({ ...a })),
  };
  const v1Snapshot = JSON.parse(JSON.stringify(v1Blob));

  const upgraded = migrateProgress(v1Blob);

  if (upgraded.version !== 2) {
    report.fail("v1-no-loss", `version should become 2 after upgrade, got ${upgraded.version}`);
  }
  if (!deepEqual(upgraded.completedLessons, v1CompletedLessons)) {
    report.fail("v1-no-loss", `completedLessons must be preserved element-for-element; got [${upgraded.completedLessons.join(", ")}]`);
  }
  if (!deepEqual(upgraded.flaggedQuestions, v1FlaggedQuestions)) {
    report.fail("v1-no-loss", `flaggedQuestions must be preserved element-for-element; got [${upgraded.flaggedQuestions.join(", ")}]`);
  }
  if (!deepEqual(upgraded.incorrectQuestions, v1IncorrectQuestions)) {
    report.fail("v1-no-loss", `incorrectQuestions must be preserved element-for-element; got [${upgraded.incorrectQuestions.join(", ")}]`);
  }
  if (!deepEqual(upgraded.attempts, v1Attempts)) {
    report.fail("v1-no-loss", `attempts must be preserved element-for-element; got ${upgraded.attempts.length} attempt(s)`);
  }
  if (typeof upgraded.topicStats !== "object" || upgraded.topicStats === null) {
    report.fail("v1-no-loss", `topicStats should be seeded as an object on upgrade`);
  }
  if (!upgraded.flashcards || !Array.isArray(upgraded.flashcards.known) || !Array.isArray(upgraded.flashcards.learning)) {
    report.fail("v1-no-loss", `flashcards.known / flashcards.learning should be seeded as arrays on upgrade`);
  }
  if (!deepEqual(v1Blob, v1Snapshot)) {
    report.fail("v1-no-loss", `migrateProgress must not mutate its input blob (history corrupted in place)`);
  }

  // ---- v2-roundtrip ----
  const v2Blob: ProgressState = {
    ...defaultProgress(),
    completedLessons: ["intro"],
    incorrectQuestions: ["d4-w-09"],
    topicStats: { pricing: { topic: "Pricing", seen: 4, correct: 1, lastSeen: 2 } },
    flashcards: { known: ["service:amazon-ec2"], learning: ["question:d1-iam-01"] },
    reviewSchedule: { "d4-w-09": { box: 1, due: 5, lastReviewed: 2 } },
  };
  const v2Snapshot = JSON.parse(JSON.stringify(v2Blob));
  const loaded = migrateProgress(v2Blob);
  if (loaded.version !== 2) {
    report.fail("v2-roundtrip", `version should stay 2 for a v2 blob, got ${loaded.version}`);
  }
  if (!deepEqual(loaded, v2Snapshot)) {
    report.fail("v2-roundtrip", `a v2 blob must load unchanged (populated fields preserved)`);
  }

  // ---- corrupt-default ----
  const corruptCases: Array<{ label: string; input: unknown }> = [
    { label: "{ version: 99 }", input: { version: 99 } },
    { label: "null", input: null },
    { label: "undefined", input: undefined },
    { label: "empty object", input: {} },
    { label: "a bare string", input: "not-a-progress-state" },
    { label: "a number", input: 42 },
  ];
  const defaults = defaultProgress();
  for (const { label, input } of corruptCases) {
    let result: ProgressState | undefined;
    try {
      result = migrateProgress(input);
    } catch (err) {
      report.fail("corrupt-default", `migrateProgress(${label}) threw instead of defaulting: ${(err as Error).message}`);
      continue;
    }
    if (!deepEqual(result, defaults)) {
      report.fail("corrupt-default", `migrateProgress(${label}) should deep-equal defaultProgress()`);
    }
  }

  // ---- wrong-kind ----
  {
    const edited = {
      version: 2,
      completedLessons: "all of them",
      incorrectQuestions: ["d3-y-02"],
      attempts: ["x", { percent: 80, finishedAt: 1 }, { percent: "80" }],
      flashcards: { known: 3 },
      runs: { good: { right: 6, total: 7, doneAt: 1 }, bad: 7, half: { open: { steps: 4 } } },
      topicStats: [],
    };
    const loaded = migrateProgress(edited);
    const expected = {
      ...defaults,
      incorrectQuestions: ["d3-y-02"],
      attempts: [{ percent: 80, finishedAt: 1 }],
      runs: { good: { right: 6, total: 7, doneAt: 1 }, half: {} },
    };
    if (!deepEqual(loaded, expected)) {
      report.fail("wrong-kind", `values of the wrong kind should give way to defaults, got ${JSON.stringify(loaded)}`);
    }
    if (!deepEqual(migrateProgress({ version: 2, runs: 7, attempts: "x" }), defaults)) {
      report.fail("wrong-kind", "runs and attempts of the wrong kind should load as empty");
    }
  }

  // ---- v2-missing-reviewSchedule ----
  const v2NoSchedule = {
    version: 2,
    completedLessons: ["intro"],
    flaggedQuestions: ["d2-x-01"],
    incorrectQuestions: ["d3-y-02"],
    attempts: [],
    topicStats: {},
    flashcards: { known: [], learning: [] },
  };
  let seededLoad: ProgressState | undefined;
  try {
    seededLoad = migrateProgress(v2NoSchedule);
  } catch (err) {
    report.fail("v2-missing-reviewSchedule", `migrateProgress threw on a v2 blob without reviewSchedule: ${(err as Error).message}`);
  }
  if (seededLoad) {
    if (typeof seededLoad.reviewSchedule !== "object" || seededLoad.reviewSchedule === null) {
      report.fail("v2-missing-reviewSchedule", `reviewSchedule should be seeded as an object on a v2 blob that omits it, got ${String(seededLoad.reviewSchedule)}`);
    }
    if (seededLoad.version !== 2) {
      report.fail("v2-missing-reviewSchedule", `version should stay 2 (no v3 bump), got ${seededLoad.version}`);
    }
    if (!deepEqual(seededLoad.flaggedQuestions, ["d2-x-01"]) || !deepEqual(seededLoad.incorrectQuestions, ["d3-y-02"])) {
      report.fail("v2-missing-reviewSchedule", `the union lists must be preserved while the new field is seeded`);
    }
  }

  // ---- v2-missing-runs ----
  {
    const { runs: _runs, ...older } = {
      ...defaultProgress(),
      completedLessons: ["intro"],
      incorrectQuestions: ["d3-y-02"],
    };
    const loaded = migrateProgress(older);
    if (typeof loaded.runs !== "object" || Object.keys(loaded.runs).length !== 0) {
      report.fail("v2-missing-runs", "runs should be seeded as an empty object");
    }
    if (loaded.version !== 2 || loaded.incorrectQuestions[0] !== "d3-y-02") {
      report.fail("v2-missing-runs", "older progress must survive while runs is seeded");
    }
  }

  // ---- v2-missing-mockSeen ----
  const v2NoMockSeen = {
    version: 2,
    completedLessons: ["intro"],
    flaggedQuestions: ["d2-x-01"],
    incorrectQuestions: ["d3-y-02"],
    attempts: [],
    topicStats: {},
    flashcards: { known: [], learning: [] },
    reviewSchedule: { "d3-y-02": { box: 0, due: 0, lastReviewed: 0 } },
  };
  let seededMockSeen: ProgressState | undefined;
  try {
    seededMockSeen = migrateProgress(v2NoMockSeen);
  } catch (err) {
    report.fail("v2-missing-mockSeen", `migrateProgress threw on a v2 blob without mockSeen: ${(err as Error).message}`);
  }
  if (seededMockSeen) {
    if (typeof seededMockSeen.mockSeen !== "object" || seededMockSeen.mockSeen === null) {
      report.fail("v2-missing-mockSeen", `mockSeen should be seeded as an object on a v2 blob that omits it, got ${String(seededMockSeen.mockSeen)}`);
    }
    if (seededMockSeen.version !== 2) {
      report.fail("v2-missing-mockSeen", `version should stay 2 (no v3 bump), got ${seededMockSeen.version}`);
    }
    if (!deepEqual(seededMockSeen.flaggedQuestions, ["d2-x-01"]) || !deepEqual(seededMockSeen.incorrectQuestions, ["d3-y-02"])) {
      report.fail("v2-missing-mockSeen", `the union lists must be preserved while mockSeen is seeded`);
    }
    if (!seededMockSeen.reviewSchedule || !deepEqual(seededMockSeen.reviewSchedule["d3-y-02"], { box: 0, due: 0, lastReviewed: 0 })) {
      report.fail("v2-missing-mockSeen", `an already-present reviewSchedule must survive while mockSeen is seeded`);
    }
  }

  console.log("Migration safety: exercised migrateProgress / defaultProgress against synthetic v1, v2, and corrupt blobs.");
  report.print();
  process.exit(report.hasFailures() ? 1 : 0);
}

main();
