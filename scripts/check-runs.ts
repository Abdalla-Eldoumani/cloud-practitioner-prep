// Checks the runs: that every stack of cards is complete and points at real
// questions, and that the rules in src/lib/run.ts and src/lib/plan.ts behave.
// It imports the code the site ships, so a pass here is a statement about the site.
//
// What the content part guards against:
//   - a card that teaches without asking, or a sort nobody can get wrong
//   - the same question in two runs, which would hand out the answer early
//   - a front too long to read in one breath
//   - an in-scope service or a task statement that no run mentions
//   - a clue that no longer matches its question after a rewrite

import { readdirSync } from "node:fs";
import { isDeepStrictEqual } from "node:util";
import { TASK_STATEMENTS } from "../src/data/blueprint";
import { CLUES } from "../src/data/clues";
import { ALL_QUESTIONS } from "../src/data/questions/index";
import { ALL_RUNS } from "../src/data/runs/index";
import { CHECKPOINT_DAYS, WEEK, checkpointKey } from "../src/data/week";
import { WARM_UP_SIZE, inARow, nextUp, weekSteps } from "../src/lib/plan";
import { defaultProgress } from "../src/lib/progress";
import { dueToday } from "../src/lib/review";
import {
  CHECKPOINT_SIZE,
  COMES_BACK_AFTER,
  MOST_TRIES,
  TEST_PASS,
  answer,
  askedIds,
  canShow,
  dealCheckpoint,
  dealRun,
  dealTest,
  finishSort,
  frontier,
  goTo,
  markClues,
  restore,
  runMinutes,
  splitExplanation,
  tally,
  togglePick,
} from "../src/lib/run";
import { normalizeTopic } from "../src/lib/topics";
import type { ProgressState, Question, Run, RunSession } from "../src/lib/types";
import { AWS_HOSTS, HISTORICAL_MARKERS, loadServices, parseUrl, serviceNamePattern } from "./content-lib";

const FRONT_WORDS = 60;
const RUN_MINUTES = 8;

const problems = new Map<string, string[]>();
function expect(ok: boolean, rule: string, detail: string): void {
  if (!ok) problems.set(rule, [...(problems.get(rule) ?? []), detail]);
}

const bank: Record<string, Question> = Object.fromEntries(ALL_QUESTIONS.map((q) => [q.id, q]));
const words = (text: string) => text.split(/\s+/).filter(Boolean).length;
const asks = (run: Run) => run.cards.flatMap((c) => c.ask ?? []);
const cardText = (run: Run) =>
  run.cards
    .flatMap((c) => [
      c.title,
      ...c.text,
      ...(c.rows ?? []).flat(),
      ...(c.sort ? [c.sort.prompt, ...c.sort.bins, ...c.sort.items.flatMap((i) => [i.text, i.why])] : []),
    ])
    .join("\n");

// ---- The content ----

const lessons = new Set(
  readdirSync(new URL("../src/content/lessons", import.meta.url))
    .filter((f) => /^[a-z].*\.mdx$/.test(f))
    .map((f) => f.replace(/\.mdx$/, "")),
);

const slugs = ALL_RUNS.map((r) => r.slug);
expect(new Set(slugs).size === slugs.length, "slugs", "two runs share a slug");
for (const { day } of WEEK) {
  expect(ALL_RUNS.some((r) => r.day === day), "days", `day ${day} has no runs`);
}
expect(
  ALL_RUNS.every((r) => WEEK.some((d) => d.day === r.day)),
  "days",
  "a run sits on a day that is not in the week",
);

const usedBy = new Map<string, string>();
for (const run of ALL_RUNS) {
  const at = run.slug;
  expect(/^[a-z0-9]+(-[a-z0-9]+)*$/.test(run.slug), "slugs", `${at} is not a clean url`);
  expect(!run.lesson || lessons.has(run.lesson), "lesson", `${at} points at ${run.lesson}`);
  expect(run.cards.length >= 5 && run.cards.length <= 7, "size", `${at} has ${run.cards.length} cards`);
  expect(run.again.length === 3, "size", `${at} closes with ${run.again.length} questions, not 3`);
  expect(run.test.length === 5, "size", `${at} tests with ${run.test.length} questions, not 5`);

  for (const id of [...asks(run), ...run.again, ...run.test]) {
    if (!bank[id]) {
      expect(false, "questions", `${at} asks ${id}, which does not exist`);
      continue;
    }
    expect(!usedBy.has(id), "questions", `${id} is in both ${usedBy.get(id)} and ${at}`);
    usedBy.set(id, at);
    expect((CLUES[id]?.length ?? 0) > 0, "clues", `${id} has no clue`);
  }

  for (const card of run.cards) {
    const where = `${at}: "${card.title}"`;
    const front = words([card.title, ...card.text, ...(card.rows ?? []).flat()].join(" "));
    expect(front <= FRONT_WORDS, "front", `${where} is ${front} words, the most is ${FRONT_WORDS}`);
    const url = parseUrl(card.source);
    expect(
      url !== null && AWS_HOSTS.has(url.host) && !HISTORICAL_MARKERS.some((re) => re.test(card.source)),
      "source",
      `${where} cites ${card.source}`,
    );
    expect((card.ask === undefined) !== (card.sort === undefined), "back", `${where} needs one back`);

    if (!card.sort) continue;
    const { bins, items } = card.sort;
    expect(bins.length >= 2 && bins.length <= 4, "sort", `${where} has ${bins.length} piles`);
    expect(items.length >= 5 && items.length <= 8, "sort", `${where} has ${items.length} items`);
    expect(bins.every((_, b) => items.some((i) => i.bin === b)), "sort", `${where} has an empty pile`);
    expect(items.every((i) => i.bin in bins), "sort", `${where} has an item for a pile that is missing`);
    expect(new Set(items.map((i) => i.text)).size === items.length, "sort", `${where} repeats an item`);
    for (const item of items) {
      expect(
        !new RegExp(`\\b${bins[item.bin]}\\b`, "i").test(item.text),
        "sort",
        `${where}: "${item.text}" names its own pile`,
      );
    }
  }

  const banned = cardText(run).match(/[—–]|\p{Extended_Pictographic}/u);
  expect(banned === null, "voice", `${at} contains ${JSON.stringify(banned?.[0])}`);
  expect((cardText(run).split("**").length - 1) % 2 === 0, "voice", `${at} has an unclosed ** mark`);
  if ([...asks(run), ...run.again].every((id) => bank[id])) {
    const minutes = runMinutes(run, bank);
    expect(minutes <= RUN_MINUTES, "size", `${at} takes about ${minutes} minutes, the most is ${RUN_MINUTES}`);
  }
}

const allText = ALL_RUNS.map(cardText).join("\n");
for (const service of loadServices()) {
  expect(serviceNamePattern(service).test(allText), "services", `${service.name} is on no card`);
}

const askedTopics = new Set([...usedBy.keys()].map((id) => `${bank[id].domain} ${normalizeTopic(bank[id].topic)}`));
for (const ts of TASK_STATEMENTS) {
  expect(
    ts.topics.some((t) => askedTopics.has(`${ts.domain} ${normalizeTopic(t)}`)),
    "statements",
    `no run asks anything from statement ${ts.id}`,
  );
}

for (const [id, clues] of Object.entries(CLUES)) {
  for (const clue of clues) {
    expect(bank[id]?.stem.includes(clue) ?? false, "clues", `${id} no longer contains "${clue}"`);
  }
}

// ---- The rules of a run ----

const run = ALL_RUNS.find((r) => r.cards.some((c) => c.sort) && r.cards.filter((c) => c.ask).length > 3)!;
const right = (s: RunSession) => bank[s.steps[s.at].ask!].correct;
const wrong = (s: RunSession) => {
  const q = bank[s.steps[s.at].ask!];
  return [q.options.find((o) => !q.correct.includes(o.id))!.id];
};
// Answer the step on screen and move to the next open one.
const go = (s: RunSession, correct: boolean): RunSession => {
  const next = s.steps[s.at].ask ? answer(s, correct ? right(s) : wrong(s), bank) : finishSort(s, 0);
  return goTo(next, frontier(next));
};

{
  const start = dealRun(run, bank);
  expect(start.steps.length === run.cards.length + 3, "deal", "a run is its cards and three questions");
  expect(!canShow(start, 1), "order", "the second card can be opened before the first is answered");

  let s = start;
  while (frontier(s) < s.steps.length) s = go(s, true);
  expect(s.steps.length === start.steps.length, "repeat", "a right answer brought a question back");
  const perfect = tally(s, bank);
  expect(perfect.right === perfect.total && perfect.total === asks(run).length + 3, "tally", "a perfect run scores less than full marks");
  expect(goTo(s, 0).at === 0 && canShow(s, 0), "order", "a finished card cannot be opened again");
}

{
  let s = dealRun(run, bank);
  while (!s.steps[s.at].ask) s = go(s, true);
  const from = s.at;
  const missed = s.steps[from].ask;
  s = answer(s, wrong(s), bank);
  const back = s.steps.findIndex((step, i) => i > from && step.ask === missed);
  expect(back === from + 1 + COMES_BACK_AFTER, "repeat", `a missed question came back after ${back - from - 1} steps`);
  expect(s.steps[back].card === s.steps[from].card, "repeat", "a returning question lost its card");
  expect(!("picked" in s.steps[back]), "repeat", "a returning question arrived already answered");

  s = goTo(s, frontier(s));
  while (frontier(s) < s.steps.length) s = go(s, s.steps[s.at].ask !== missed);
  const shown = s.steps.filter((step) => step.ask === missed).length;
  expect(shown === MOST_TRIES, "repeat", `a question missed every time was asked ${shown} times`);
  const score = tally(s, bank);
  expect(score.right === score.total - 1, "tally", "one question missed three times must cost one point");
  expect(askedIds(s).length === score.total, "tally", "askedIds repeats a question");
}

{
  let s = dealTest(run, bank);
  expect(s.steps.length === run.test.length && TEST_PASS < run.test.length, "deal", "the test has the wrong size");
  s = go(s, false);
  expect(s.steps.length === run.test.length, "repeat", "a miss in the test came back");
}

expect(isDeepStrictEqual(togglePick(["a"], "b", 1), ["b"]), "pick", "a single answer was not replaced");
expect(isDeepStrictEqual(togglePick(["a"], "a", 1), ["a"]), "pick", "tapping a single answer again took it away");
expect(isDeepStrictEqual(togglePick(["a", "b"], "a", 2), ["b"]), "pick", "tapping a picked option again kept it");
expect(isDeepStrictEqual(togglePick(["a", "b"], "c", 2), ["b", "c"]), "pick", "a third pick did not replace the oldest of two");

// ---- Saved runs ----

{
  const s = go(dealRun(run, bank), true);
  const saved = JSON.parse(JSON.stringify(s));
  expect(isDeepStrictEqual(restore(saved, run.cards.length, bank), s), "restore", "a saved run did not survive a reload");
  const broken: [string, unknown][] = [
    ["nothing", undefined],
    ["a string", "open"],
    ["no steps", { ...saved, steps: [] }],
    ["a position past the end", { ...saved, at: 99 }],
    ["a card that was removed", { ...saved, steps: [{ card: 40 }], at: 0 }],
    ["a question that was removed", { ...saved, steps: [{ ask: "gone", order: ["a"] }], at: 0 }],
    ["an inherited name", { ...saved, steps: [{ ask: "constructor", order: [] }], at: 0 }],
    ["options that changed", { ...saved, steps: [{ ...dealTest(run, bank).steps[0], order: ["a", "z"] }], at: 0 }],
    ["a null step", { ...saved, steps: [null], at: 0 }],
  ];
  for (const [what, open] of broken) {
    let result: unknown = "threw";
    try {
      result = restore(open, run.cards.length, bank);
    } catch {
      // reported below
    }
    expect(result === null, "restore", `${what} was accepted as a saved run`);
  }
}

// ---- Checkpoints ----

for (const day of CHECKPOINT_DAYS) {
  const s = dealCheckpoint(day, ALL_RUNS, bank);
  const ids = askedIds(s);
  expect(ids.length === CHECKPOINT_SIZE && s.steps.length === CHECKPOINT_SIZE, "checkpoint", `day ${day} asks ${ids.length} questions`);
  const days = ids.map((id) => ALL_RUNS.find((r) => r.test.includes(id))?.day ?? 99);
  expect(days.every((d) => d <= day), "checkpoint", `day ${day} asks about a later day`);
  expect(days.filter((d) => d === day).length >= 8, "checkpoint", `day ${day} asks too little about its own runs`);
  const covered = new Set(ids.map((id) => ALL_RUNS.findIndex((r) => r.day === day && r.test.includes(id))));
  covered.delete(-1);
  expect(covered.size === ALL_RUNS.filter((r) => r.day === day).length, "checkpoint", `day ${day} leaves out one of its runs`);

  const seen = Object.fromEntries(ids.map((id) => [id, 1]));
  const second = askedIds(dealCheckpoint(day, ALL_RUNS, bank, seen));
  expect(second.filter((id) => seen[id]).length === 0, "checkpoint", `day ${day} repeats questions on a second try`);
}
{
  const s = dealCheckpoint(3, ALL_RUNS, bank);
  const changed = answer(answer(s, wrong(s), bank), right(s), bank);
  expect(changed.steps.length === s.steps.length, "checkpoint", "changing an answer added a question");
  expect(tally(changed, bank).right === 1, "checkpoint", "a changed answer was not the one that counted");
  expect(canShow(s, 7), "checkpoint", "questions must be open in any order");
}

// ---- What to do next ----

const steps = weekSteps(ALL_RUNS);
const NOON = new Date(2027, 0, 5, 12).getTime();
const HOUR = 3_600_000;
const state = (over: Partial<ProgressState>): ProgressState => ({ ...defaultProgress(), ...over });
const doneThrough = (key: string, at = NOON - 30 * HOUR) => {
  const upTo = steps.findIndex((s) => s.key === key);
  return Object.fromEntries(
    steps.slice(0, upTo + 1).filter((s) => s.kind !== "mock").map((s) => [s.key, { doneAt: at, right: 8, total: 9 }]),
  );
};
const exam = (finishedAt: number, percent = 80) => ({
  id: `exam-${finishedAt}`, mode: "exam" as const, domain: "all" as const, percent, total: 65, finishedAt, durationSeconds: 4000,
});
const keyOf = (p: ProgressState) => {
  const n = nextUp(steps, p, NOON);
  if (n.kind === "finished") return n.ready ? "finished, ready" : "finished, not ready";
  return n.kind === "warm-up" ? n.kind : `${n.kind} ${n.step.key}`;
};

expect(steps.filter((s) => s.kind === "mock").length === 3, "plan", "the week should hold three mock exams");
expect(new Set(steps.map((s) => s.key)).size === steps.length, "plan", "two steps share a key");
const first = ALL_RUNS.find((r) => r.day === 1)!.slug;
const lastOfDay1 = ALL_RUNS.filter((r) => r.day === 1).at(-1)!.slug;
const missedYesterday = {
  incorrectQuestions: ["a", "b", "c"],
  reviewSchedule: Object.fromEntries(["a", "b", "c"].map((id) => [id, { box: 1, due: NOON + 3 * HOUR, lastReviewed: NOON - 21 * HOUR }])),
};
const cases: [string, ProgressState, string][] = [
  ["a new learner", state({}), `step ${first}`],
  ["old mistakes and nothing finished", state({ incorrectQuestions: ["a", "b", "c", "d"] }), `step ${first}`],
  ["old mock scores and nothing finished", state({ attempts: [exam(NOON - 900 * HOUR)] }), `step ${first}`],
  ["day one's runs finished", state({ runs: doneThrough(lastOfDay1) }), `step ${checkpointKey(1)}`],
  ["a new morning with mistakes", state({ runs: doneThrough(checkpointKey(1)), ...missedYesterday }), "warm-up"],
  [
    "the same mistakes, reviewed an hour ago",
    state({
      runs: doneThrough(checkpointKey(1)),
      ...missedYesterday,
      reviewSchedule: Object.fromEntries(["a", "b", "c"].map((id) => [id, { box: 0, due: NOON - HOUR, lastReviewed: NOON - HOUR }])),
    }),
    `step ${ALL_RUNS.find((r) => r.day === 2)!.slug}`,
  ],
  [
    "a run left half way",
    state({ runs: { [run.slug]: { open: go(dealRun(run, bank), true) } }, ...missedYesterday }),
    `carry-on ${run.slug}`,
  ],
  ["a run opened and never answered", state({ runs: { [run.slug]: { open: dealRun(run, bank) } } }), `step ${first}`],
  ["day five finished", state({ runs: doneThrough(checkpointKey(5)) }), "step mock-1"],
  [
    "day five finished, with a mock from before the week",
    state({ runs: doneThrough(checkpointKey(5)), attempts: [exam(NOON - 900 * HOUR)] }),
    "step mock-1",
  ],
  [
    "the first mock taken",
    state({ runs: doneThrough(checkpointKey(5)), attempts: [exam(NOON - HOUR)] }),
    `step ${ALL_RUNS.find((r) => r.day === 6)!.slug}`,
  ],
  [
    "everything done, with one good mock out of the last two",
    state({ runs: doneThrough(steps.at(-1)!.key), attempts: [84, 90, 90].map((p, h) => exam(NOON - h * HOUR, p)) }),
    "finished, not ready",
  ],
  [
    "everything done, with the last two mocks good",
    state({ runs: doneThrough(steps.at(-1)!.key), attempts: [85, 90, 60].map((p, h) => exam(NOON - h * HOUR, p)) }),
    "finished, ready",
  ],
];
for (const [who, progress, want] of cases) {
  const got = keyOf(progress);
  expect(got === want, "plan", `${who}: expected "${want}", got "${got}"`);
}
{
  const many = Array.from({ length: 25 }, (_, i) => `q${i}`);
  const n = nextUp(steps, state({ runs: doneThrough(first), incorrectQuestions: many }), NOON);
  expect(n.kind === "warm-up" && n.count === WARM_UP_SIZE, "plan", "a warm-up must stay short");
  const review = { ...exam(NOON - HOUR), mode: "review" as const };
  const after = nextUp(steps, state({ runs: doneThrough(first), incorrectQuestions: many, attempts: [review] }), NOON);
  expect(after.kind === "step", "plan", "one warm-up a day is enough");
  const nextDay = nextUp(steps, state({ runs: doneThrough(first), incorrectQuestions: many, attempts: [review] }), NOON + 24 * HOUR);
  expect(nextDay.kind === "warm-up", "plan", "the rest of the mistakes must come back the next day");
  const late = { x: { box: 1, due: NOON + 9 * HOUR, lastReviewed: NOON - 15 * HOUR } };
  expect(dueToday(["x"], late, NOON).length === 1, "plan", "a question due tonight must be due this morning");
  const tomorrow = { x: { box: 1, due: NOON + 23 * HOUR, lastReviewed: NOON - HOUR } };
  expect(dueToday(["x"], tomorrow, NOON).length === 0, "plan", "a question graded today came round again");
}

{
  const MINUTE = HOUR / 60;
  const ago = (...minutes: number[]) =>
    inARow(Object.fromEntries(minutes.map((m) => [`run-${m}`, { doneAt: NOON - m * MINUTE }])), NOON);
  expect(ago() === 0 && ago(0) === 1, "plan", "no runs are none in a row, and one is one");
  expect(ago(0, 8, 16, 24) === 4, "plan", "four runs, eight minutes apart, are four in a row");
  expect(ago(0, 8, 45, 53) === 2, "plan", "a long pause starts the count again");
  expect(ago(30, 38) === 0, "plan", "runs from before a long pause are not in a row with now");
}

// ---- Small text helpers ----

for (const id of usedBy.keys()) {
  const q = bank[id];
  if (!q) continue;
  const parts = markClues(q.stem, CLUES[id] ?? []);
  expect(parts.map((p) => p.text).join("") === q.stem, "clues", `marking ${id} changed its text`);
  const [why, rest] = splitExplanation(q.explanation);
  expect(why.length > 0 && `${why} ${rest}`.trim() === q.explanation, "explanation", `splitting ${id} lost text`);
  expect(rest !== "", "explanation", `${id} never gets to the wrong options`);
}

if (problems.size > 0) {
  const total = [...problems.values()].flat().length;
  console.error("FAIL: the runs have problems.");
  for (const [rule, details] of problems) {
    console.error(`  [${rule}] ${details.length}`);
    for (const d of details.slice(0, 30)) console.error(`      - ${d}`);
    if (details.length > 30) console.error(`      ... and ${details.length - 30} more`);
  }
  console.error(`${total} problem(s).`);
  process.exit(1);
}

const minutes = ALL_RUNS.map((r) => runMinutes(r, bank));
console.log(
  `PASS: ${ALL_RUNS.length} runs, ${Math.min(...minutes)} to ${Math.max(...minutes)} minutes each, ` +
    `${ALL_RUNS.reduce((n, r) => n + r.cards.length, 0)} cards, ${usedBy.size} questions, every service on a card.`,
);
