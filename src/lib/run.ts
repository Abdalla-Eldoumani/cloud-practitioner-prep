// The rules of a run: what comes next, what comes back, and when it is over.
// Everything here takes its state as an argument and returns a new one, so the
// player and scripts/check-runs.ts follow the same rules.

import type { Question, Run, RunSession, RunStep } from "./types";
import { shuffle } from "./exam";
import { orderedOptions } from "./options";
import { isAnswerCorrect } from "./scoring";

// A missed question returns after this many other steps: far enough to have left
// your head, close enough to be the same sitting.
export const COMES_BACK_AFTER = 3;

// The most times one run asks the same question. After that it waits for review.
export const MOST_TRIES = 3;

// Right answers, out of a run's test questions, that let you skip its cards.
export const TEST_PASS = 4;

export const CHECKPOINT_SIZE = 12;
const CHECKPOINT_FROM_TODAY = 8;

export type Bank = Readonly<Record<string, Question>>;

function deal(id: string, bank: Bank): RunStep {
  return { ask: id, order: orderedOptions(bank[id]).map((o) => o.id) };
}

export function dealRun(run: Run, bank: Bank): RunSession {
  return {
    kind: "cards",
    at: 0,
    steps: [
      ...run.cards.map((c, card) => (c.ask ? { card, ...deal(c.ask, bank) } : { card })),
      ...run.again.map((id) => deal(id, bank)),
    ],
  };
}

// Questions without cards, answered one by one, each asked once.
export function dealSet(ids: readonly string[], bank: Bank): RunSession {
  return { kind: "test", at: 0, steps: ids.map((id) => deal(id, bank)) };
}

export function dealTest(run: Run, bank: Bank): RunSession {
  return dealSet(shuffle(run.test), bank);
}

// Mostly the day's own runs, a few from the days before it. The questions are the
// ones each run keeps for its skip test, so somebody who went through the cards
// has been taught every answer and has seen none of the questions.
export function dealCheckpoint(
  day: number,
  runs: readonly Pick<Run, "day" | "test">[],
  bank: Bank,
  seen: Readonly<Record<string, number>> = {},
): RunSession {
  const freshFirst = (ids: readonly string[]) =>
    shuffle(ids).sort((a, b) => (seen[a] ?? 0) - (seen[b] ?? 0));

  // One from each run in turn, so no run is left out while another gives three.
  const piles = shuffle(runs.filter((r) => r.day === day)).map((r) => freshFirst(r.test));
  const today: string[] = [];
  for (let i = 0; piles.some((p) => i < p.length); i++) {
    for (const pile of piles) if (i < pile.length) today.push(pile[i]);
  }

  const before = freshFirst(runs.filter((r) => r.day < day).flatMap((r) => r.test));
  const fromToday = before.length > 0 ? CHECKPOINT_FROM_TODAY : CHECKPOINT_SIZE;
  const ids = [
    ...today.slice(0, fromToday),
    ...before.slice(0, CHECKPOINT_SIZE - fromToday),
  ];
  return { kind: "checkpoint", at: 0, steps: shuffle(ids).map((id) => deal(id, bank)) };
}

export function isAnswered(step: RunStep): boolean {
  return step.picked !== undefined || step.misses !== undefined;
}

export function isRight(step: RunStep, bank: Bank): boolean {
  if (step.ask === undefined) return step.misses === 0;
  return step.picked !== undefined && isAnswerCorrect(bank[step.ask], step.picked);
}

// Tap an option on or off. A question never holds more picks than it asks for: one
// too many takes the place of the oldest.
export function togglePick(picked: readonly string[], id: string, need: number): string[] {
  if (need > 1 && picked.includes(id)) return picked.filter((x) => x !== id);
  return [...picked, id].slice(-need);
}

// Record the answer to the step on screen. In a run, a miss puts the same question
// back a few steps later, with its options in a new order.
export function answer(session: RunSession, picked: string[], bank: Bank): RunSession {
  const step = session.steps[session.at];
  if (step?.ask === undefined) return session;
  const steps = session.steps.slice();
  steps[session.at] = { ...step, picked };

  const misses = (step.repeat ?? 0) + 1;
  if (
    session.kind === "cards" &&
    misses < MOST_TRIES &&
    !isAnswerCorrect(bank[step.ask], picked)
  ) {
    const again: RunStep = { ...step, ...deal(step.ask, bank), repeat: misses };
    steps.splice(session.at + 1 + COMES_BACK_AFTER, 0, again);
  }
  return { ...session, steps };
}

export function finishSort(session: RunSession, misses: number): RunSession {
  const steps = session.steps.slice();
  steps[session.at] = { ...steps[session.at], misses };
  return { ...session, steps };
}

// The first step still waiting for an answer; the number of steps when none is.
export function frontier(session: RunSession): number {
  const i = session.steps.findIndex((s) => !isAnswered(s));
  return i === -1 ? session.steps.length : i;
}

// Looking back is always allowed. Looking ahead would show questions out of
// order, except in a checkpoint, where you can answer in any order you like.
export function canShow(session: RunSession, at: number): boolean {
  if (at < 0 || at >= session.steps.length) return false;
  return session.kind === "checkpoint" || at <= frontier(session);
}

export function goTo(session: RunSession, at: number): RunSession {
  return canShow(session, at) ? { ...session, at } : session;
}

// First tries only: getting it right after seeing the answer is practice, not a score.
export function tally(session: RunSession, bank: Bank): { right: number; total: number } {
  const first = session.steps.filter((s) => s.ask !== undefined && !s.repeat);
  return { right: first.filter((s) => isRight(s, bank)).length, total: first.length };
}

export function askedIds(session: RunSession): string[] {
  return [...new Set(session.steps.flatMap((s) => (s.ask === undefined ? [] : [s.ask])))];
}

// Saved sessions outlive content updates and can come from an imported file, so
// one is only picked up again if every step still points at something real.
export function restore(open: unknown, cards: number, bank: Bank): RunSession | null {
  if (typeof open !== "object" || open === null) return null;
  const { kind, steps, at } = open as Partial<RunSession>;
  if (kind !== "cards" && kind !== "test" && kind !== "checkpoint") return null;
  if (!Array.isArray(steps) || steps.length === 0) return null;
  if (typeof at !== "number" || !(at in steps)) return null;
  const good = steps.every((s: RunStep | null) => {
    if (typeof s !== "object" || s === null) return false;
    if (s.card !== undefined && !(Number.isInteger(s.card) && s.card >= 0 && s.card < cards)) {
      return false;
    }
    if (s.ask === undefined) return s.card !== undefined;
    const question = Object.hasOwn(bank, s.ask) ? bank[s.ask] : undefined;
    if (!question || !Array.isArray(s.order)) return false;
    if (s.picked !== undefined && !Array.isArray(s.picked)) return false;
    const real = question.options.map((o) => o.id).sort().join();
    return [...s.order].sort().join() === real;
  });
  return good ? { kind, steps, at } : null;
}

// Cut a question's text into plain parts and the words that give the answer away.
export function markClues(
  text: string,
  clues: readonly string[],
): { text: string; clue: boolean }[] {
  const found = clues
    .map((clue) => ({ from: text.indexOf(clue), to: text.indexOf(clue) + clue.length }))
    .filter((f) => f.from >= 0)
    .sort((a, b) => a.from - b.from);
  const parts: { text: string; clue: boolean }[] = [];
  let at = 0;
  for (const { from, to } of found) {
    if (from < at) continue;
    if (from > at) parts.push({ text: text.slice(at, from), clue: false });
    parts.push({ text: text.slice(from, to), clue: true });
    at = to;
  }
  if (at < text.length) parts.push({ text: text.slice(at), clue: false });
  return parts;
}

// An explanation opens with why the right answer is right and goes on to the
// wrong ones. The opening is what most people want to read. A very short first
// sentence ("Compliance is shared.") says too little alone, so it keeps the next.
export function splitExplanation(text: string): [why: string, rest: string] {
  const start = 45;
  const end = text.slice(start).search(/[.!?]\s+(?=["“(]?[A-Z0-9]|re:Post)/);
  if (end === -1) return [text, ""];
  return [text.slice(0, start + end + 1), text.slice(start + end + 1).trim()];
}

const PLAIN = new Set(
  "the and for with are from that this its which what who how when where has have can will your you one two aws amazon service services use uses using used into than then per each more most over under any not without only".split(" "),
);
const own = (text: string) =>
  new Set(
    (text.match(/[A-Za-z0-9-]{2,}/g) ?? [])
      .map((w) => w.toLowerCase())
      .filter((w) => !PLAIN.has(w))
      .map((w) => w.replace(/(?:ing|ed|es|s|ions?|ity|ly|er|al)$/, "")),
  );

// The sentence of an explanation that goes into one option, and the stretch of it about that
// option. The sentence stays whole, because a "do not" at the start can cover all of it.
export function aboutOption(q: Question, id: string): { sentence: string; part: string } | null {
  const written = q.distractorRationales?.[id];
  if (written) return { sentence: written, part: "" };
  const byOption = new Map(q.options.map((o) => [o.id, own(o.text)]));
  const mine = [...byOption.get(id)!].filter((w) => ![...byOption].some(([other, set]) => other !== id && set.has(w)));
  // The one piece with the most words only this option has. Nothing when two pieces tie.
  const best = (pieces: string[]) => {
    const hits = pieces.map((piece) => mine.filter((w) => own(piece).has(w)).length);
    const top = Math.max(...hits);
    const clear = top > 0 && top * 3 >= mine.length && hits.filter((n) => n === top).length === 1;
    return clear ? pieces[hits.indexOf(top)] : "";
  };
  const sentence = best(q.explanation.split(/(?<=[.!?])\s+/));
  return sentence ? { sentence, part: best(sentence.split(/[,;]\s+(?:and\s+|while\s+)?/)).replace(/\.$/, "") } : null;
}

const words = (text: string) => text.split(/\s+/).filter(Boolean).length;

// Reading at 200 words a minute, plus a few seconds to make up your mind. Every fourth
// question counts twice, because the ones you miss come back.
export function runMinutes(run: Run, bank: Bank): number {
  let read = 0;
  let decide = 0;
  for (const card of run.cards) {
    read += words([card.title, ...card.text, ...(card.rows ?? []).flat()].join(" "));
    if (card.sort) {
      read += words(card.sort.items.map((i) => `${i.text} ${i.why}`).join(" "));
      decide += card.sort.items.length * 4;
    }
  }
  [...run.cards.flatMap((c) => c.ask ?? []), ...run.again].forEach((id, i) => {
    const q = bank[id];
    const times = i % 4 === 3 ? 2 : 1;
    read += times * words([q.stem, ...q.options.map((o) => o.text), splitExplanation(q.explanation)[0]].join(" "));
    decide += times * 8;
  });
  return Math.max(1, Math.round((read / 200) + decide / 60));
}
