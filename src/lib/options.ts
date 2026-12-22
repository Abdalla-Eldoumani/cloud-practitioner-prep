import type { Option, Question } from "./types";
import { shuffle } from "./exam";

// The right answer is written first, so options are never shown in the order they were
// written. A caller shuffles once, when it deals a question, and keeps the result (in a
// run's steps, or in SavedExam), so options hold still while a question is on screen and
// come back the same after a reload.
export function orderedOptions(question: Question): Option[] {
  return shuffle(question.options);
}
