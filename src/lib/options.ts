import type { Option, Question } from "./types";
import { shuffle } from "./exam";

// The single option-order path. Every place options render goes through this so
// per-instance shuffle is centralized, not reimplemented per mode.
//
// Returns a fresh permutation of question.options on each call, reusing the
// Fisher-Yates shuffle from exam.ts (Don't-Hand-Roll: no second randomizer). The
// authoring convention puts the correct option first; shuffling at render time
// neutralizes that, and check-shuffle-uniformity.ts is the guarantee that the
// correct option's rendered position is fair across the bank.
//
// A caller works the order out once, when it deals a question, and keeps it (in a
// run's steps, or in SavedExam), so options hold still while a question is on
// screen and come back the same after a reload.
export function orderedOptions(question: Question): Option[] {
  return shuffle(question.options);
}
