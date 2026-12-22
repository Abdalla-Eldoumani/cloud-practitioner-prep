// Test-wise lint over the typed question bank. A learner who has noticed that the
// right answer tends to be the longest option, or the one that repeats a word from
// the question, can pass without knowing the material, and their practice score
// then says nothing about the exam. These rules keep every such shortcut close to
// chance. Every rule is a hard failure; offending ids print grouped by their
// source file, and the exit code is 1 if any rule fired, else 0.
//
// Length rules (option text character counts):
//   ratio           a single-answer correct option longer than RATIO_LIMIT x
//                   its longest distractor
//   single-longest  among four-option single-answer questions, the share whose
//                   correct option is strictly the longest, outside SINGLE_RANK
//   single-shortest the same share for strictly the shortest, outside
//                   SINGLE_RANK
//   multi-longest   bank-wide share of multi-answer questions whose correct set
//                   is the N longest options (no distractor is longer than
//                   any correct option; a tie at the boundary still sorts the
//                   correct set to the top), outside MULTI_LONGEST
//
// Wording rules (four-option single answers, each scored as a guessing strategy;
// a strategy right more often than WORDING_LIMIT fails):
//   echo            pick the one option that repeats a word from the question
//   punctuation     pick the one option with a comma, colon, semicolon, or bracket
//   absolutes       drop the options that say always, never, only, all, and so on,
//                   then guess among the rest

import { globby } from "globby";
import { pathToFileURL } from "node:url";
import { loadQuestions, resolveGlob } from "./content-lib";
import type { Question } from "../src/lib/types";

// Chance for either end of a four-option single answer is 25%. The band leaves
// room for answers that are naturally the most or least specific, while a share
// far below chance would let a learner rule an end out.
const SINGLE_RANK = { min: 0.18, max: 0.32 };
// Chance for choose-2-of-5 is 10%. The ceiling allows the same headroom, and the
// floor keeps "never pick the longest pair" from becoming a rule of thumb.
const MULTI_LONGEST = { min: 0.03, max: 0.2 };
const RATIO_LIMIT = 1.5;
// Chance is 25% on four options. A few points above it is normal, because a right
// answer about a named topic sometimes has to use the topic's own word.
const WORDING_LIMIT = 0.4;

const ABSOLUTES =
  /\b(?:always|never|only|entirely|permanently|exactly|at all|completely|forever|purely|solely|every|all)\b/i;
const COMMON_WORDS = new Set(
  "the and for with are from that this its which what who how when where does has have can will would should their they them your you one two aws amazon service services use uses using used into than then per each more most over under between because not any".split(
    " ",
  ),
);

const QUESTION_FILES_GLOB = resolveGlob("../src/data/questions/domain-*.ts");

// Map every question id to its source file name, so a content pass knows which
// file to open. Imports each topic file rather than parsing source.
async function fileById(): Promise<Map<string, string>> {
  const map = new Map<string, string>();
  for (const file of await globby(QUESTION_FILES_GLOB)) {
    const base = file.split("/").pop() ?? file;
    const mod: Record<string, unknown> = await import(pathToFileURL(file).href);
    for (const value of Object.values(mod)) {
      if (!Array.isArray(value)) continue;
      for (const q of value as Question[]) {
        if (q && typeof q.id === "string") map.set(q.id, base);
      }
    }
  }
  return map;
}

function split(q: Question): { right: number[]; wrong: number[] } {
  const correct = new Set(q.correct);
  const right: number[] = [];
  const wrong: number[] = [];
  for (const o of q.options) (correct.has(o.id) ? right : wrong).push(o.text.length);
  return { right, wrong };
}

function printGrouped(title: string, ids: string[], files: Map<string, string>): void {
  const groups = new Map<string, string[]>();
  for (const id of ids) {
    const f = files.get(id) ?? "(unknown file)";
    if (!groups.has(f)) groups.set(f, []);
    groups.get(f)!.push(id);
  }
  console.log(`\n${title}`);
  const sorted = [...groups].sort((a, b) => b[1].length - a[1].length);
  for (const [f, list] of sorted) console.log(`  ${f} (${list.length}): ${list.join(", ")}`);
}

// The words of a text that could carry meaning, cut to a rough stem so that
// "scaling" and "scales" count as the same word.
function contentWords(text: string): Set<string> {
  const words = text.toLowerCase().match(/[a-z0-9]+/g) ?? [];
  return new Set(
    words
      .filter((w) => w.length > 2 && !COMMON_WORDS.has(w))
      .map((w) => w.replace(/(?:ing|ed|es|s|ions?|ity|ly|er|al)$/, "").slice(0, 7)),
  );
}

// The options a guessing strategy leaves standing, or null when it does not apply.
type Strategy = (stem: string, options: string[]) => number[] | null;

const onlyOne = (flags: boolean[]): number[] | null =>
  flags.filter(Boolean).length === 1 ? [flags.indexOf(true)] : null;

const STRATEGIES: Record<string, Strategy> = {
  echo: (stem, options) => {
    const inStem = contentWords(stem);
    const perOption = options.map(contentWords);
    const echoes = perOption.map((words, i) => {
      const elsewhere = new Set(perOption.flatMap((o, j) => (j === i ? [] : [...o])));
      return [...words].filter((w) => inStem.has(w) && !elsewhere.has(w)).length;
    });
    const most = Math.max(...echoes);
    return most === 0 ? null : onlyOne(echoes.map((n) => n === most));
  },
  punctuation: (_stem, options) => onlyOne(options.map((t) => /[,:;(]/.test(t))),
  absolutes: (_stem, options) => {
    const plain = options.flatMap((t, i) => (ABSOLUTES.test(t) ? [] : [i]));
    return plain.length === 0 || plain.length === options.length ? null : plain;
  },
};

const pct = (n: number, d: number) => (d === 0 ? "0.0" : ((100 * n) / d).toFixed(1));

async function main(): Promise<void> {
  const questions = loadQuestions();
  const files = await fileById();

  const ratio: string[] = [];
  const singleLongest: string[] = [];
  const singleShortest: string[] = [];
  const multiLongest: string[] = [];
  let singles = 0;
  let fourOption = 0;
  let multis = 0;

  for (const q of questions) {
    const { right, wrong } = split(q);
    if (wrong.length === 0) continue;
    const maxWrong = Math.max(...wrong);
    if (q.type === "single") {
      singles++;
      if (right[0] > RATIO_LIMIT * maxWrong) ratio.push(q.id);
      // Rank shares are only comparable across questions with the same option
      // count, since chance for each end depends on it.
      if (q.options.length !== 4) continue;
      fourOption++;
      if (right[0] > maxWrong) singleLongest.push(q.id);
      if (right[0] < Math.min(...wrong)) singleShortest.push(q.id);
    } else {
      multis++;
      if (Math.min(...right) >= maxWrong) multiLongest.push(q.id);
    }
  }

  const share = (n: number, d: number) => (d === 0 ? 0 : n / d);
  const band = (b: { min: number; max: number }) => `${b.min * 100}-${b.max * 100}%`;
  const failures: string[] = [];

  console.log(`Distractor lint: ${questions.length} questions (${singles} single, ${multis} multi).`);
  console.log(
    `  single: correct > ${RATIO_LIMIT}x longest distractor ${ratio.length} (limit 0)`,
  );
  console.log(
    `  single (4 options): correct strictly longest ${singleLongest.length}/${fourOption} (${pct(singleLongest.length, fourOption)}%, band ${band(SINGLE_RANK)})`,
  );
  console.log(
    `  single (4 options): correct strictly shortest ${singleShortest.length}/${fourOption} (${pct(singleShortest.length, fourOption)}%, band ${band(SINGLE_RANK)})`,
  );
  console.log(
    `  multi: correct set is the N longest ${multiLongest.length}/${multis} (${pct(multiLongest.length, multis)}%, band ${band(MULTI_LONGEST)})`,
  );

  // An upper breach lists the questions to fix; a lower breach has no single
  // offender, so it only names the rank that needs more questions.
  const checkBand = (rule: string, ids: string[], total: number, b: { min: number; max: number }, title: string) => {
    const s = share(ids.length, total);
    if (s > b.max) {
      failures.push(rule);
      printGrouped(`[${rule}] above ${b.max * 100}%, ${title}:`, ids, files);
    } else if (s < b.min) {
      failures.push(rule);
      console.log(`
[${rule}] below ${b.min * 100}%: ${ids.length}/${total}, ${title}.`);
    }
  };

  if (ratio.length > 0) {
    failures.push("ratio");
    printGrouped(`[ratio] correct option over ${RATIO_LIMIT}x the longest distractor:`, ratio, files);
  }
  checkBand("single-longest", singleLongest, fourOption, SINGLE_RANK, "correct option strictly longest");
  checkBand("single-shortest", singleShortest, fourOption, SINGLE_RANK, "correct option strictly shortest");
  checkBand("multi-longest", multiLongest, multis, MULTI_LONGEST, "correct set is the N longest options");

  // Score each guessing strategy: how often it is right, on the questions it
  // applies to. A strategy that leaves several options counts as a guess among them.
  for (const [rule, strategy] of Object.entries(STRATEGIES)) {
    let applies = 0;
    let right = 0;
    const givenAway: string[] = [];
    for (const q of questions) {
      if (q.type !== "single" || q.options.length !== 4) continue;
      const kept = strategy(q.stem, q.options.map((o) => o.text));
      if (kept === null) continue;
      applies++;
      if (!kept.some((i) => q.correct.includes(q.options[i].id))) continue;
      right += 1 / kept.length;
      if (kept.length === 1) givenAway.push(q.id);
    }
    console.log(
      `  wording (4 options): ${rule} strategy right ${pct(right, applies)}% of the ${applies} questions it applies to (limit ${WORDING_LIMIT * 100}%)`,
    );
    if (share(right, applies) > WORDING_LIMIT) {
      failures.push(rule);
      printGrouped(`[${rule}] the ${rule} strategy gives these away:`, givenAway, files);
    }
  }

  if (failures.length === 0) {
    console.log("\nPASS: neither length nor wording gives the answer away.");
    process.exit(0);
  }
  console.error(`\nFAIL: ${failures.join(", ")}`);
  process.exit(1);
}

main().catch((err) => {
  console.error("lint-distractors crashed:", err);
  process.exit(1);
});
