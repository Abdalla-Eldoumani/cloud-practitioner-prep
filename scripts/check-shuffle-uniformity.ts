// Checks the shuffling of the answer options, through the function the site uses.
//
// What fails:
//   permutation   a shuffle that drops, repeats, or invents an option
//   uniformity    a right answer that lands in one position more often than in the others
//
// Questions with several right answers have no single position, so only the first rule
// applies to them. Run with `npm run lint:shuffle`.

import { orderedOptions } from "../src/lib/options";
import { loadQuestions } from "./content-lib";
import type { Question } from "../src/lib/types";

// A fixed seed, for this check only. Thousands of positions are measured, so without it a
// fair shuffle would cross the limit by luck about once in fifty runs.
let rngState = 0x1a2b3c4d;
Math.random = function seededRandom(): number {
  rngState |= 0;
  rngState = (rngState + 0x6d2b79f5) | 0;
  let t = Math.imul(rngState ^ (rngState >>> 15), 1 | rngState);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};

// Enough that luck moves a share by about one point.
const SAMPLES = 2000;

// Several times what luck does, and far less than a real bias would.
const TOLERANCE = 0.05;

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
      console.log("\nPASS: every ordering is a valid permutation and the correct-option position is uniform within tolerance.");
      return;
    }
    let total = 0;
    console.error("\nFAIL: shuffle integrity violations:");
    for (const [rule, items] of this.failures) {
      total += items.length;
      console.error(`  [${rule}] ${items.length}`);
      for (const d of items.slice(0, 50)) console.error(`      - ${d}`);
      if (items.length > 50) console.error(`      ... and ${items.length - 50} more`);
    }
    console.error(`\n${total} violation(s) across ${this.failures.size} rule(s).`);
  }
}

function isValidPermutation(question: Question, orderedIds: string[]): boolean {
  if (orderedIds.length !== question.options.length) return false;
  const want = new Set(question.options.map((o) => o.id));
  const seen = new Set<string>();
  for (const id of orderedIds) {
    if (!want.has(id)) return false;
    if (seen.has(id)) return false;
    seen.add(id);
  }
  return seen.size === want.size;
}

function main(): void {
  const questions = loadQuestions();
  const report = new Reporter();

  let singleChecked = 0;
  let multiChecked = 0;

  for (const q of questions) {
    const n = q.options.length;
    const isSingle = q.type === "single" && q.correct.length === 1;
    const correctId = isSingle ? q.correct[0] : null;

    const positionCounts = new Array<number>(n).fill(0);
    let permutationBroken = false;

    for (let s = 0; s < SAMPLES; s++) {
      const order = orderedOptions(q).map((o) => o.id);

      if (!permutationBroken && !isValidPermutation(q, order)) {
        report.fail(
          "permutation",
          `${q.id}: produced an ordering that is not a permutation of its options`,
        );
        permutationBroken = true;
      }

      if (correctId !== null) {
        const idx = order.indexOf(correctId);
        if (idx >= 0) positionCounts[idx] += 1;
      }
    }

    if (correctId !== null) {
      singleChecked += 1;
      const ideal = 1 / n;
      for (let i = 0; i < n; i++) {
        const freq = positionCounts[i] / SAMPLES;
        if (Math.abs(freq - ideal) > TOLERANCE) {
          report.fail(
            "uniformity",
            `${q.id}: correct option lands at position ${i} ${(freq * 100).toFixed(1)}% of the time (ideal ${(ideal * 100).toFixed(1)}%, tolerance +/-${(TOLERANCE * 100).toFixed(0)}pp)`,
          );
        }
      }
    } else {
      multiChecked += 1;
    }
  }

  console.log(
    `Shuffle uniformity: ${questions.length} questions (${singleChecked} single-answer position-checked, ${multiChecked} multi-answer permutation-only), ${SAMPLES} samples each.`,
  );
  console.log(
    `  tolerance: +/-${(TOLERANCE * 100).toFixed(0)}pp absolute deviation from the ideal 1/N position frequency.`,
  );

  report.print();
  process.exit(report.hasFailures() ? 1 : 0);
}

main();
