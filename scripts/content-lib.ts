// Shared by the checks: how they report, where sources may be, how to find them, and how to
// tell whether an explanation says anything about a wrong option.

import { globby } from "globby";
import matter from "gray-matter";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { ALL_QUESTIONS } from "../src/data/questions/index";
import { ALL_RUNS } from "../src/data/runs/index";
import { COMPARE_GROUPS } from "../src/data/services/compare";
import { ALL_SERVICES } from "../src/data/services/index";
import type { Question, ServiceEntry } from "../src/lib/types";

// Collects what a check finds, then prints it and ends the process. Long lists are cut short
// unless LINT_FULL=1.
export class Reporter {
  private failures = new Map<string, string[]>();
  private warnings = new Map<string, string[]>();

  constructor(private readonly check: string) {}

  fail(rule: string, detail: string): void {
    this.failures.set(rule, [...(this.failures.get(rule) ?? []), detail]);
  }

  // Printed, but does not fail the check.
  warn(rule: string, detail: string): void {
    this.warnings.set(rule, [...(this.warnings.get(rule) ?? []), detail]);
  }

  finish(): never {
    this.list("warnings", this.warnings, 5);
    this.list("problems", this.failures, 50);
    const failed = this.failures.size > 0;
    console.log(`\n${failed ? "FAIL" : "PASS"}: ${this.check}`);
    process.exit(failed ? 1 : 0);
  }

  private list(title: string, found: Map<string, string[]>, cap: number): void {
    if (found.size === 0) return;
    const most = process.env.LINT_FULL ? Infinity : cap;
    console.log(`\n${[...found.values()].flat().length} ${title}`);
    for (const [rule, items] of found) {
      console.log(`  [${rule}] ${items.length}`);
      for (const item of items.slice(0, most)) console.log(`      - ${item}`);
      if (items.length > most) console.log(`      ... and ${items.length - most} more`);
    }
  }
}

// globby wants forward slashes, on Windows too.
export function resolveGlob(relative: string): string {
  return fileURLToPath(new URL(relative, import.meta.url)).replace(/\\/g, "/");
}

// The only hosts a source may be on. re:Post is left out on purpose: an answer from the
// community is not documentation.
export const AWS_HOSTS = new Set<string>([
  "docs.aws.amazon.com",
  "aws.amazon.com",
  "calculator.aws",
]);

const LESSONS_GLOB = resolveGlob("../src/content/lessons/*.mdx");

// Addresses AWS uses for pages it keeps "for historical reference only".
export const HISTORICAL_MARKERS: RegExp[] = [
  /historical[-_]?reference/i,
  /\/archive(?:d)?\//i,
  /\/previous(?:-version)?\//i,
  /for-historical-reference/i,
  // Archived at its old address, so only its name gives it away.
  /\/how-aws-pricing-works\//i,
  // Became one Well-Architected Framework document in November 2026.
  /\/wellarchitected\/latest\/(?:operational-excellence|security|reliability|performance-efficiency|cost-optimization|sustainability)-pillar\//i,
];

// Options are shuffled, so "option b" or "the second answer" would point at the wrong one.
// The letter or ordinal has to be next to option, choice, or answer, which leaves "On-Demand
// option" and "the first Region" alone. "a" after answer is left alone too: it is nearly
// always the article ("answers a different need").
export const OPTION_LETTER_RE =
  /\boption\s+\(?[a-f]\)?\b|\b(?:choice|answer)s?\s+\(?[b-f]\)?\b|\b(?:first|second|third|fourth|fifth|last)\s+(?:option|choice|answer)\b/i;

export function loadQuestions(): Question[] {
  return ALL_QUESTIONS;
}

export function questionRefUrls(): string[] {
  return loadQuestions().map((q) => q.reference.url);
}

export function loadServices(): ServiceEntry[] {
  return ALL_SERVICES;
}

// A comparison can cite a page of its own besides those of its services.
export function catalogRefUrls(): string[] {
  const serviceUrls = loadServices().map((s) => s.reference.url);
  const compareUrls = COMPARE_GROUPS.flatMap((g) =>
    g.reference ? [g.reference.url] : [],
  );
  return [...serviceUrls, ...compareUrls];
}

// Matches any name a lesson, a card or a question would use for a service: the
// exam name, the exam name without its vendor prefix, or the short form.
export function serviceNamePattern(s: ServiceEntry): RegExp {
  const names = [s.name, s.name.replace(/^(AWS|Amazon) /, ""), s.shortName ?? ""]
    .map((n) => n.replace(/\s*\(.*\)$/, ""))
    .filter((n) => n !== "")
    .map((n) => n.replace(/[.*+?^${}()|[\]\\]/g, "\\$&").replace(/\s+/g, "\\s+"));
  return new RegExp(`\\b(?:${names.join("|")})(?![A-Za-z])`);
}

// The AWS page behind every card front.
export function runRefUrls(): string[] {
  return ALL_RUNS.flatMap((r) => r.cards.map((c) => c.source));
}

export function countByDomain(
  questions: Question[] = loadQuestions(),
): Record<number, number> {
  return questions.reduce<Record<number, number>>((acc, q) => {
    acc[q.domain] = (acc[q.domain] ?? 0) + 1;
    return acc;
  }, {});
}

// Markdown links, links in angle brackets, and plain addresses.
function linksFromMdx(body: string): string[] {
  const out: string[] = [];
  const patterns = [
    /\]\((https?:\/\/[^)\s]+)\)/gi, // [label](url)
    /<(https?:\/\/[^>\s]+)>/gi, //     <url> autolink
    /(?<![("<])\bhttps?:\/\/[^\s)<>"']+/gi, // bare url not already captured
  ];
  for (const re of patterns) {
    for (const m of body.matchAll(re)) {
      out.push(m[1] ?? m[0]);
    }
  }
  return out;
}

export async function extractMdxLinks(): Promise<string[]> {
  const files = await globby(LESSONS_GLOB);
  const urls: string[] = [];
  for (const file of files) {
    const raw = readFileSync(file, "utf8");
    const { content } = matter(raw);
    urls.push(...linksFromMdx(content));
  }
  return urls;
}

// null for a malformed address, so that it can be reported.
export function parseUrl(raw: string): URL | null {
  try {
    return new URL(raw);
  } catch {
    return null;
  }
}

// Too common to tell one option from another.
const STOPWORDS = new Set<string>([
  "the", "a", "an", "and", "or", "but", "for", "to", "of", "in", "on", "at",
  "by", "with", "from", "as", "is", "are", "was", "were", "be", "been", "being",
  "it", "its", "this", "that", "these", "those", "you", "your", "they", "them",
  "their", "can", "will", "would", "should", "could", "may", "might", "must",
  "not", "no", "only", "all", "any", "each", "every", "into", "than", "then",
  "so", "if", "when", "which", "who", "whom", "whose", "what", "where", "while",
  "use", "uses", "used", "using", "provide", "provides", "provided", "service",
  "services", "aws", "amazon", "option", "options", "feature", "features",
  "resource", "resources", "data", "across", "within", "between", "over",
  "such", "set", "sets", "one", "two", "more", "most", "some", "other",
]);

function norm(token: string): string {
  return token.toLowerCase().replace(/[^a-z0-9+]/gi, "");
}

// What sets an option apart: names of several words, and any word over three letters that
// is not too common.
function tokensFromText(text: string): string[] {
  const tokens = new Set<string>();

  // Names such as "Amazon Elastic Block Store".
  for (const m of text.matchAll(/\b([A-Z][A-Za-z0-9]+(?:[\s-][A-Z0-9][A-Za-z0-9]+)+)/g)) {
    const phrase = m[1].trim();
    const n = norm(phrase.replace(/[\s-]+/g, " "));
    if (n.length > 3) tokens.add(phrase.toLowerCase().replace(/[\s-]+/g, " "));
  }

  for (const raw of text.split(/[^A-Za-z0-9+]+/)) {
    const word = raw.trim();
    if (word.length <= 3) continue;
    const n = norm(word);
    if (n.length <= 3) continue;
    if (STOPWORDS.has(n)) continue;
    tokens.add(n);
  }

  return [...tokens];
}

// For each wrong option, the words an explanation would use if it said anything about it.
// One of them is enough. Words the right answer shares are left out.
export function incorrectOptionTokens(
  question: Question,
): Record<string, string[]> {
  const correctIds = new Set(question.correct);

  const correctTokens = new Set<string>();
  for (const opt of question.options) {
    if (correctIds.has(opt.id)) {
      for (const t of tokensFromText(opt.text)) correctTokens.add(t);
    }
  }

  const result: Record<string, string[]> = {};
  for (const opt of question.options) {
    if (correctIds.has(opt.id)) continue;
    const distinguishing = tokensFromText(opt.text).filter(
      (t) => !correctTokens.has(t),
    );
    result[opt.id] = distinguishing;
  }
  return result;
}
