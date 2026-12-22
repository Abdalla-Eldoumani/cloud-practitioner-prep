// Checks when missed questions come back, through the functions the site uses, with the
// clock pinned.
//
// What fails:
//   promote        a right answer that does not move a question one box up, or moves it
//                  past the last one
//   reset          a wrong answer that does not send it back to the start
//   due-first      an order other than most overdue, then weakest, then longest ago
//   never-lose-id  a question that goes missing when the list is put in order
//   queue          through the store: two right answers on one day that count twice, right
//                  on three days that does not take it off the list, or a lucky guess that
//                  does not come back
//
// Run with `npm run check:review`.

import {
  MAX_BOX,
  REVIEW_INTERVALS_MS,
  dueToday,
  nextEntry,
  orderReviewQueue,
} from "../src/lib/review";
import { $progress, askAgain, noteAnswers } from "../src/lib/store";
import type { ReviewEntry } from "../src/lib/types";

const NOW = 1_700_000_000_000;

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
      console.log("\nPASS: a correct review promotes (capped at MAX_BOX), a wrong review resets to box 0 due now, the queue orders due -> box -> lastReviewed, no id is ever lost, and a question leaves the list after three good days.");
      return;
    }
    let total = 0;
    console.error("\nFAIL: review-schedule behavior violations:");
    for (const [rule, items] of this.failures) {
      total += items.length;
      console.error(`  [${rule}] ${items.length}`);
      for (const d of items) console.error(`      - ${d}`);
    }
    console.error(`\n${total} violation(s) across ${this.failures.size} rule(s).`);
  }
}

function sameMembers(a: readonly string[], b: readonly string[]): boolean {
  if (a.length !== b.length) return false;
  const sa = new Set(a);
  const sb = new Set(b);
  if (sa.size !== a.length) return false;
  if (sa.size !== sb.size) return false;
  for (const id of sa) if (!sb.has(id)) return false;
  return true;
}

function main(): void {
  const report = new Reporter();

  // ---- promote ----
  const first = nextEntry(undefined, true, NOW);
  if (first.box !== 1) {
    report.fail("promote", `a first correct grade should land at box 1, got ${first.box}`);
  }
  if (first.due !== NOW + REVIEW_INTERVALS_MS[1]) {
    report.fail("promote", `box 1 due should be NOW + interval[1], got ${first.due - NOW} after NOW`);
  }
  if (first.lastReviewed !== NOW) {
    report.fail("promote", `lastReviewed should stamp NOW, got ${first.lastReviewed}`);
  }
  let entry: ReviewEntry = first;
  for (let step = 2; step <= MAX_BOX; step++) {
    entry = nextEntry(entry, true, NOW);
    if (entry.box !== step) {
      report.fail("promote", `correct grade ${step} should reach box ${step}, got ${entry.box}`);
    }
    if (entry.due !== NOW + REVIEW_INTERVALS_MS[entry.box]) {
      report.fail("promote", `box ${entry.box} due should match its interval`);
    }
  }
  const capped = nextEntry({ box: MAX_BOX, due: 0, lastReviewed: 0 }, true, NOW);
  if (capped.box !== MAX_BOX) {
    report.fail("promote", `a correct grade at MAX_BOX should stay at ${MAX_BOX}, got ${capped.box}`);
  }
  if (capped.due !== NOW + REVIEW_INTERVALS_MS[MAX_BOX]) {
    report.fail("promote", `MAX_BOX due should be NOW + interval[MAX_BOX]`);
  }

  // ---- reset ----
  for (const fromBox of [0, 1, 2, MAX_BOX]) {
    const reset = nextEntry({ box: fromBox, due: NOW + 999, lastReviewed: 0 }, false, NOW);
    if (reset.box !== 0) {
      report.fail("reset", `a wrong grade from box ${fromBox} should reset to box 0, got ${reset.box}`);
    }
    if (reset.due !== NOW) {
      report.fail("reset", `box 0 should be due now (NOW + interval[0]=0), got ${reset.due - NOW} after NOW`);
    }
  }

  // ---- due-first ----
  const schedule: Record<string, ReviewEntry> = {
    overdue: { box: 2, due: NOW - 10_000, lastReviewed: NOW - 10_000 },
    soon: { box: 0, due: NOW + 1_000, lastReviewed: NOW },
    later: { box: 3, due: NOW + 50_000, lastReviewed: NOW },
    // due with `soon`, from a higher box
    soonHighBox: { box: 2, due: NOW + 1_000, lastReviewed: NOW },
    // due with `soon`, seen longer ago
    soonOld: { box: 0, due: NOW + 1_000, lastReviewed: NOW - 5_000 },
  };
  const ordered = orderReviewQueue(
    ["later", "soon", "overdue", "soonHighBox", "soonOld"],
    schedule,
    NOW,
  );
  const expected = ["overdue", "soonOld", "soon", "soonHighBox", "later"];
  if (ordered.join(",") !== expected.join(",")) {
    report.fail("due-first", `expected [${expected.join(", ")}], got [${ordered.join(", ")}]`);
  }

  // ---- never-lose-id ----
  // `fresh` was never scheduled. It counts as the most overdue.
  const ids = ["overdue", "fresh", "soon", "later"];
  const withFresh = orderReviewQueue(ids, schedule, NOW);
  if (!sameMembers(ids, withFresh)) {
    report.fail("never-lose-id", `ordering must be a permutation of the input; input [${ids.join(", ")}], got [${withFresh.join(", ")}]`);
  }
  if (withFresh[0] !== "fresh") {
    report.fail("never-lose-id", `a never-scheduled id (due 0) should sort first as most overdue, got [${withFresh.join(", ")}]`);
  }
  if (orderReviewQueue([], schedule, NOW).length !== 0) {
    report.fail("never-lose-id", `an empty id list should order to an empty queue`);
  }

  // ---- queue: what an answer does to the list of mistakes ----
  // The store reads the clock itself, so the clock is moved under it.
  const realNow = Date.now;
  let clock = new Date(2027, 0, 4, 9).getTime();
  Date.now = () => clock;
  const grade = (correct: boolean) => noteAnswers([{ questionId: "q", correct }]);
  const box = () => $progress.get().reviewSchedule?.q?.box;
  const listed = () => $progress.get().incorrectQuestions.includes("q");
  const expect = (ok: boolean, detail: string) => {
    if (!ok) report.fail("queue", detail);
  };

  grade(true);
  expect(!listed() && box() === undefined, "a right answer to a question that was never missed joined the list");
  grade(false);
  expect(listed() && box() === 0, "a miss did not join the list");
  grade(true);
  grade(true);
  expect(box() === 1, `two right answers on one day should count once, got box ${box()}`);
  clock += 86_400_000;
  grade(true);
  expect(listed() && box() === 2, "right on a second day should keep it on the list, one step further");
  clock += 86_400_000;
  grade(true);
  expect(!listed() && box() === undefined, "right on a third day should take it off the list");

  askAgain("guess");
  const waiting = () => $progress.get().reviewSchedule ?? {};
  expect(dueToday(["guess"], waiting()).length === 0, "a guess came back the same day");
  clock += 86_400_000;
  expect(dueToday(["guess"], waiting()).length === 1, "a guess did not come back the next day");
  expect($progress.get().flaggedQuestions.includes("guess"), "a guess is not on the list");
  Date.now = realNow;

  console.log(`Review schedule: exercised nextEntry / orderReviewQueue / MAX_BOX (=${MAX_BOX}) against a fixed clock.`);
  report.print();
  process.exit(report.hasFailures() ? 1 : 0);
}

main();
