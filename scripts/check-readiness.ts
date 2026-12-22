// Checks when the site calls somebody ready, through the same computeReadiness the
// progress page uses.
//
// What fails:
//   per-domain        a percentage that is not right answers over answers
//   under-sample      a perfect score on a handful of questions that counts as ready
//   all-domains-gate  three strong domains that hide a weak one
//   not-averaged      the same, when even the average would pass
//   all-ready         four strong domains that do not count as ready
//
// Run with `npm run check:readiness`.

import {
  EXAM_READY_PERCENT,
  MIN_DOMAIN_SAMPLE,
  computeReadiness,
} from "../src/lib/readiness";
import type { Domain, ProgressState, Question, TopicStat } from "../src/lib/types";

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
      console.log("\nPASS: per-domain percent matches the stats, an under-sampled domain never reads ready, a single weak domain blocks the all-domains gate (it is not an average), and only every-domain-strong-over-min-sample reads ready.");
      return;
    }
    let total = 0;
    console.error("\nFAIL: readiness behavior violations:");
    for (const [rule, items] of this.failures) {
      total += items.length;
      console.error(`  [${rule}] ${items.length}`);
      for (const d of items) console.error(`      - ${d}`);
    }
    console.error(`\n${total} violation(s) across ${this.failures.size} rule(s).`);
  }
}

// Only the id, the domain, and the topic matter here.
function poolQuestion(id: string, domain: Domain, topic: string): Question {
  return {
    id,
    domain,
    type: "single",
    topic,
    difficulty: "easy",
    stem: "",
    options: [],
    correct: [],
    explanation: "",
    reference: { label: "", url: "" },
    lastVerified: "2026-06-24",
  };
}

const POOL: Question[] = [
  poolQuestion("q1", 1, "A"),
  poolQuestion("q2", 2, "B"),
  poolQuestion("q3", 3, "C"),
  poolQuestion("q4", 4, "D"),
];

// Takes [answers, right answers] for each topic.
function stats(entries: Record<string, [number, number]>): Pick<ProgressState, "topicStats"> {
  const topicStats: Record<string, TopicStat> = {};
  for (const [topic, [seen, correct]] of Object.entries(entries)) {
    topicStats[topic] = { topic, seen, correct };
  }
  return { topicStats };
}

function main(): void {
  const report = new Reporter();

  // ---- per-domain ----
  const perDomain = computeReadiness(
    stats({ A: [20, 18], B: [20, 17], C: [20, 19], D: [20, 16] }),
    POOL,
  );
  const expectPercent: Record<number, number> = { 1: 90, 2: 85, 3: 95, 4: 80 };
  for (const d of perDomain.byDomain) {
    const want = expectPercent[d.domain];
    if (d.percent !== want) {
      report.fail("per-domain", `domain ${d.domain} percent should be ${want} (round(correct/seen*100)), got ${d.percent}`);
    }
  }

  // ---- under-sample ----
  const fewSeen = Math.max(1, MIN_DOMAIN_SAMPLE - 1);
  const underSample = computeReadiness(
    stats({ A: [fewSeen, fewSeen], B: [25, 24], C: [25, 24], D: [25, 24] }),
    POOL,
  );
  const d1 = underSample.byDomain.find((d) => d.domain === 1);
  if (!d1) {
    report.fail("under-sample", "domain 1 missing from the report");
  } else {
    if (d1.percent !== 100) {
      report.fail("under-sample", `domain 1 should be at 100% in this case, got ${d1.percent}`);
    }
    if (d1.ready !== false) {
      report.fail("under-sample", `domain 1 at 100% but seen ${d1.seen} (< ${MIN_DOMAIN_SAMPLE}) must NOT be ready`);
    }
  }
  if (underSample.overallReady !== false) {
    report.fail("under-sample", "an under-sampled domain must block overallReady even at 100%");
  }

  // ---- all-domains-gate ----
  const gate = computeReadiness(
    stats({ A: [30, 29], B: [30, 28], C: [30, 29], D: [30, 15] }),
    POOL,
  );
  const gateD4 = gate.byDomain.find((d) => d.domain === 4);
  if (gateD4 && gateD4.percent >= EXAM_READY_PERCENT) {
    report.fail("all-domains-gate", `test setup: domain 4 should be below ${EXAM_READY_PERCENT}%, got ${gateD4.percent}`);
  }
  if (gate.overallReady !== false) {
    report.fail("all-domains-gate", `overallReady must be false when one domain is below ${EXAM_READY_PERCENT}% though the others are strong`);
  }

  // ---- not-averaged ----
  // 100, 100, 100, and 40 percent average out at exactly 85, the mark for ready.
  const weakDomainStats = stats({ A: [30, 30], B: [30, 30], C: [30, 30], D: [30, 12] });
  const notAveraged = computeReadiness(weakDomainStats, POOL);
  const percents = notAveraged.byDomain.map((d) => d.percent);
  const simpleAvg = percents.reduce((s, p) => s + p, 0) / percents.length;
  const totalSeen = notAveraged.byDomain.reduce((s, d) => s + d.seen, 0);
  const totalCorrect = notAveraged.byDomain.reduce((s, d) => s + d.correct, 0);
  const weightedAvg = Math.round((totalCorrect / totalSeen) * 100);
  if (simpleAvg < EXAM_READY_PERCENT || weightedAvg < EXAM_READY_PERCENT) {
    report.fail("not-averaged", `test setup: both averages must clear ${EXAM_READY_PERCENT}% so the property is non-trivial (simple=${simpleAvg}, weighted=${weightedAvg})`);
  }
  if (notAveraged.overallReady !== false) {
    report.fail("not-averaged", `overallReady must be false: a 40% domain blocks readiness even though both the simple (${simpleAvg}) and weighted (${weightedAvg}) averages clear ${EXAM_READY_PERCENT}% — the signal is the all-domains gate, not an average`);
  }
  const weak = notAveraged.byDomain.find((d) => d.domain === 4);
  if (weak && weak.ready !== false) {
    report.fail("not-averaged", `the 40% domain must be the not-ready one, got ready=${weak.ready} at ${weak.percent}%`);
  }

  // ---- all-ready ----
  const allReady = computeReadiness(
    stats({ A: [25, 24], B: [25, 24], C: [25, 24], D: [25, 24] }),
    POOL,
  );
  for (const d of allReady.byDomain) {
    if (!d.ready) {
      report.fail("all-ready", `domain ${d.domain} should be ready at ${d.percent}% over ${d.seen} answers`);
    }
  }
  if (allReady.overallReady !== true) {
    report.fail("all-ready", "overallReady must be true when every domain clears the threshold over the minimum sample");
  }

  console.log(`Readiness: exercised computeReadiness against a four-domain pool (EXAM_READY_PERCENT=${EXAM_READY_PERCENT}, MIN_DOMAIN_SAMPLE=${MIN_DOMAIN_SAMPLE}).`);
  report.print();
  process.exit(report.hasFailures() ? 1 : 0);
}

main();
