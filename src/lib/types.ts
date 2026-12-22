
export type Domain = 1 | 2 | 3 | 4;

export type QuestionType = "single" | "multi";

export type Difficulty = "easy" | "medium" | "hard";

export interface Option {
  id: string; // stable within a question, e.g. "a", "b", "c"
  text: string;
}

export interface DocReference {
  label: string;
  url: string; // canonical AWS documentation URL backing the explanation
}

export interface Question {
  id: string; // globally unique, e.g. "d2-shared-responsibility-01"
  domain: Domain;
  type: QuestionType;
  topic: string; // short subject tag, e.g. "Shared Responsibility Model"
  difficulty: Difficulty;
  stem: string; // the question text
  options: Option[];
  // Option ids that are correct. Length 1 for single, 2+ for multi.
  correct: string[];
  explanation: string; // why the answer is right, and why distractors are wrong
  reference: DocReference;
  // The day the facts were last checked against AWS docs (YYYY-MM-DD).
  lastVerified: string;
  // Why each wrong option is wrong, by option id, because options are shuffled.
  distractorRationales?: Record<string, string>;
  services?: string[];
}

// ---- Services ----

export interface ServiceEntry {
  id: string; // stable slug, globally unique, e.g. "amazon-ec2", "aws-kms"
  name: string; // canonical exam name, e.g. "Amazon EC2"
  shortName?: string; // common short form for search/compare, e.g. "EC2", "KMS"
  domain: Domain; // primary exam domain 1-4 (lint enforces 1..4)
  category: string; // the AWS appendix category, e.g. "Compute"
  purpose: string; // what it is, in one line
  whenToUse: string; // when you would pick it
  reference: DocReference;
  lastVerified: string;
  aliases?: string[]; // other names people search for
  relatedTerms?: string[]; // plain words for what it does
  relatedServices?: string[]; // ids
}

export interface CompareRow {
  axis: string; // the question the row answers, e.g. "What it is"
  // By service id, because on a phone the columns turn into rows.
  cells: Record<string, string>;
}

// Services people mix up, side by side.
export interface CompareGroup {
  id: string; // slug, e.g. "ec2-vs-lambda-vs-fargate"
  title: string; // e.g. "EC2 vs Lambda vs Fargate"
  framing: string; // how to tell them apart, in one line
  serviceIds: string[]; // in column order
  rows: CompareRow[];
  reference?: DocReference; // an AWS page that compares them, when there is one
  lastVerified: string;
}

// ---- Runs (the short card stacks each study day is made of) ----

export interface SortItem {
  text: string;
  bin: number; // index into the exercise's bins
  why: string; // shown once the item has been placed
}

// A card back that asks the reader to sort things instead of answering a
// question from the bank. Used where telling similar names apart is the skill.
export interface SortExercise {
  prompt: string;
  bins: string[];
  items: SortItem[];
}

interface CardFront {
  title: string;
  text: string[]; // short paragraphs; **word** marks a term worth remembering
  rows?: [term: string, meaning: string][];
  source: string; // the AWS page behind this front
}

// The front teaches and the back asks, so a card always has exactly one back.
export type RunCard = CardFront &
  (
    | { ask: string; sort?: undefined } // a Question id
    | { sort: SortExercise; ask?: undefined }
  );

// About five minutes of study on one idea.
export interface Run {
  slug: string;
  day: number; // 1-7
  domain: Domain;
  title: string;
  promise: string; // finishes the sentence "After this you can ..."
  lesson?: string; // slug of the lesson that goes deeper
  cards: RunCard[];
  again: string[]; // question ids asked after the last card, without a card
  test: string[]; // question ids for proving you already know the run
}

// One thing on screen in a run: a card, or a question without a card.
export interface RunStep {
  card?: number; // index into the run's cards
  ask?: string; // question id; absent when the back of the card is a sort
  order?: string[]; // option ids as shown, fixed when the step is dealt
  picked?: string[]; // the answer, once given
  misses?: number; // a finished sort: how many items went into the wrong pile first
  repeat?: number; // how many times this question has already been missed in this run
}

export interface RunSession {
  // "cards" teaches, "test" skips the cards, "checkpoint" gives no feedback until
  // it is handed in.
  kind: "cards" | "test" | "checkpoint";
  steps: RunStep[];
  at: number; // the step on screen
}

// What the browser remembers about one run or checkpoint.
export interface RunRecord {
  open?: RunSession; // unfinished, so a reload carries on where it stopped
  doneAt?: number; // epoch ms of the latest finish
  right?: number; // right first time, on the latest finish
  total?: number;
}

// One answer the user submitted for one question.
export interface AttemptAnswer {
  questionId: string;
  selected: string[]; // option ids the user chose
  flagged: boolean;
}

export interface DomainScore {
  domain: Domain;
  total: number;
  correct: number;
  percent: number; // 0-100, rounded
}

// Worked out from the raw percent. It is not the AWS scaled score.
export type Readiness = "not-ready" | "building" | "on-track" | "exam-ready";

export interface AttemptResult {
  total: number;
  correct: number;
  percent: number; // 0-100, rounded
  byDomain: DomainScore[];
  readiness: Readiness;
  mode: QuizMode;
  finishedAt: number; // epoch ms
  durationSeconds: number;
}

export type QuizMode = "practice" | "exam" | "review" | "drill";

// ---- Progress (persisted in the browser) ----

export interface AttemptSummary {
  id: string;
  mode: QuizMode;
  domain: Domain | "all";
  percent: number;
  total: number;
  finishedAt: number;
  durationSeconds: number;
}

// Where a missed question stands. The higher the box, the longer it waits.
export interface ReviewEntry {
  box: number; // 0 is just missed
  due: number; // epoch ms
  lastReviewed: number; // epoch ms
}

// Accuracy on one topic, added up over every set and mock. Topics are finer than domains,
// so practice can aim at what is really weak.
export interface TopicStat {
  topic: string;
  seen: number;
  correct: number;
  lastSeen?: number; // epoch ms
}

// The optional fields came after version 2 and need no new version: progress.ts fills in
// whatever a saved copy lacks.
export interface ProgressState {
  version: 2;
  completedLessons: string[]; // lesson slugs marked done
  flaggedQuestions: string[]; // answered right, but the reader asked to see them again
  incorrectQuestions: string[]; // missed, and not yet right on three days
  attempts: AttemptSummary[];
  // By normalizeTopic(topic).
  topicStats: Record<string, TopicStat>;
  // By cardKey (lib/flashcards.ts).
  flashcards: {
    known: string[];
    learning: string[];
    lastSeen?: Record<string, number>;
  };
  // By question id, for everything on the two lists above.
  reviewSchedule?: Record<string, ReviewEntry>;
  // How often each question has come up in a finished mock, run, or checkpoint. A mock
  // prefers the lowest counts.
  mockSeen?: Record<string, number>;
  // By run slug, or "checkpoint-<day>".
  runs?: Record<string, RunRecord>;
}
