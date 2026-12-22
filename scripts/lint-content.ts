// Checks the question bank and the dates on the lessons.
//
// What fails:
//   floor            a domain with fewer questions than DOMAIN_QUESTION_FLOORS
//   lastVerified     a question without the date it was checked against AWS
//   lesson-updated   a lesson without a date
//   duplicate-stem   two questions in the same words
//   option-letter    an explanation that names an option by letter or position
//   domain-tag       a domain that does not exist, or not the one in the file's name
//   wrong-options    an explanation that says nothing about one of the wrong options
//   rationale-map    reasons for some of the wrong options and not for all
//
// "12-month free tier" is a warning: AWS changed the free tier in 2025, so the sentence
// needs a second look. LINT_FULL=1 lists every problem instead of the first ones.

import { globby } from "globby";
import matter from "gray-matter";
import { readFileSync } from "node:fs";
import { pathToFileURL } from "node:url";
import {
  OPTION_LETTER_RE,
  countByDomain,
  incorrectOptionTokens,
  loadQuestions,
  resolveGlob,
} from "./content-lib";
import { DOMAIN_QUESTION_FLOORS } from "../src/lib/constants";
import type { Domain, Question } from "../src/lib/types";

// Justified exceptions to the whole-bank ACC-04 coverage gate, by question id.
// Starts EMPTY. An id is added only with a written one-line justification when a
// later content pass confirms the explanation genuinely addresses every
// distractor in prose the token heuristic cannot detect (for example a purely
// conceptual true/false distractor with no nameable distinguishing term). A bare
// warning is never an acceptable substitute for a hard failure here; this list
// is the only sanctioned escape, and every entry is tracked in the summary.
const ACC04_COVERAGE_ALLOWLIST: ReadonlySet<string> = new Set<string>([
  // (empty — populated by later content plans with a justification per id)
]);

const VALID_DOMAINS: ReadonlySet<number> = new Set([1, 2, 3, 4]);
const LESSONS_GLOB = resolveGlob("../src/content/lessons/*.mdx");
const QUESTION_FILES_GLOB = resolveGlob("../src/data/questions/domain-*.ts");

class Reporter {
  private failures = new Map<string, string[]>();
  private warnings = new Map<string, string[]>();

  fail(rule: string, detail: string): void {
    if (!this.failures.has(rule)) this.failures.set(rule, []);
    this.failures.get(rule)!.push(detail);
  }

  warn(rule: string, detail: string): void {
    if (!this.warnings.has(rule)) this.warnings.set(rule, []);
    this.warnings.get(rule)!.push(detail);
  }

  hasFailures(): boolean {
    return this.failures.size > 0;
  }

  print(): void {
    const full = !!process.env.LINT_FULL;
    if (this.warnings.size > 0) {
      console.log("\nWarnings (review, non-blocking):");
      for (const [rule, items] of this.warnings) {
        console.log(`  [${rule}] ${items.length}`);
        const cap = full ? items.length : 25;
        for (const d of items.slice(0, cap)) console.log(`      - ${d}`);
        if (items.length > cap) console.log(`      ... and ${items.length - cap} more`);
      }
    }

    if (this.failures.size === 0) {
      console.log("\nPASS: every hard content rule holds.");
      return;
    }

    let total = 0;
    console.error("\nFAIL: hard content rule violations:");
    for (const [rule, items] of this.failures) {
      total += items.length;
      console.error(`  [${rule}] ${items.length}`);
      const cap = full ? items.length : 50;
      for (const d of items.slice(0, cap)) console.error(`      - ${d}`);
      if (items.length > cap) console.error(`      ... and ${items.length - cap} more`);
    }
    console.error(`\n${total} hard violation(s) across ${this.failures.size} rule(s).`);
  }
}

function normalizeStem(stem: string): string {
  return stem.trim().toLowerCase().replace(/\s+/g, " ");
}

// The domain in the name of the file each question is in.
async function fileDomainById(): Promise<Map<string, number>> {
  const files = await globby(QUESTION_FILES_GLOB);
  const map = new Map<string, number>();
  for (const file of files) {
    const base = file.split("/").pop() ?? file;
    const fileDomain = Number(base.match(/^domain-(\d)/)?.[1]);
    if (!VALID_DOMAINS.has(fileDomain)) continue;
    const mod: Record<string, unknown> = await import(pathToFileURL(file).href);
    for (const value of Object.values(mod)) {
      if (!Array.isArray(value)) continue;
      for (const q of value as Question[]) {
        if (q && typeof q.id === "string") map.set(q.id, fileDomain);
      }
    }
  }
  return map;
}

async function main(): Promise<void> {
  const questions = loadQuestions();
  const report = new Reporter();

  const counts = countByDomain(questions);
  for (const domainKey of Object.keys(DOMAIN_QUESTION_FLOORS)) {
    const d = Number(domainKey) as Domain;
    const have = counts[d] ?? 0;
    const floor = DOMAIN_QUESTION_FLOORS[d];
    if (have < floor) {
      report.fail("floor", `domain ${d}: ${have} questions, below floor ${floor}`);
    }
  }

  const fileDomain = await fileDomainById();

  const seenStems = new Map<string, string>();

  for (const q of questions) {
    if (!q.lastVerified || q.lastVerified.trim() === "") {
      report.fail("lastVerified", `${q.id}: missing lastVerified`);
    }

    const key = normalizeStem(q.stem);
    if (seenStems.has(key)) {
      report.fail(
        "duplicate-stem",
        `${q.id} duplicates ${seenStems.get(key)}`,
      );
    } else {
      seenStems.set(key, q.id);
    }

    if (OPTION_LETTER_RE.test(q.explanation)) {
      report.fail("option-letter", `${q.id}: explanation names an option by letter/ordinal`);
    }
    for (const [optionId, reason] of Object.entries(q.distractorRationales ?? {})) {
      if (OPTION_LETTER_RE.test(reason)) {
        report.fail(
          "option-letter",
          `${q.id}: distractorRationales["${optionId}"] names an option by letter/ordinal`,
        );
      }
    }

    // The prefix of an id can name another domain. Saved progress is stored under the id, so
    // it stays the same when a question moves.
    if (!VALID_DOMAINS.has(q.domain)) {
      report.fail("domain-tag", `${q.id}: domain ${q.domain} not in {1,2,3,4}`);
    }
    const srcDomain = fileDomain.get(q.id);
    if (srcDomain !== undefined && srcDomain !== q.domain) {
      report.fail(
        "domain-tag",
        `${q.id}: source-file domain ${srcDomain} != domain field ${q.domain}`,
      );
    }

    // An option whose words are all in the right answer as well cannot be checked this
    // way.
    if (!ACC04_COVERAGE_ALLOWLIST.has(q.id)) {
      const explanationLower = q.explanation.toLowerCase();
      const tokensByOption = incorrectOptionTokens(q);
      for (const [optionId, tokens] of Object.entries(tokensByOption)) {
        if (tokens.length === 0) continue;
        const covered = tokens.some((t) => explanationLower.includes(t));
        if (!covered) {
          report.fail(
            "acc04-coverage",
            `${q.id}: explanation does not name distractor "${optionId}" (none of: ${tokens.slice(0, 6).join(", ")})`,
          );
        }
      }
    }

    if (q.distractorRationales && Object.keys(q.distractorRationales).length > 0) {
      const correct = new Set(q.correct);
      for (const opt of q.options) {
        if (correct.has(opt.id)) continue;
        const reason = q.distractorRationales[opt.id];
        if (reason === undefined) {
          report.fail("rationale-map", `${q.id}: distractorRationales missing option "${opt.id}"`);
        } else if (reason.trim() === "") {
          report.fail("rationale-map", `${q.id}: distractorRationales has an empty reason for "${opt.id}"`);
        }
      }
    } else {
      report.warn("rationale-map-missing", q.id);
    }

    const stale = /12[\s-]?month.*free tier/i;
    if (stale.test(q.stem) || stale.test(q.explanation)) {
      report.warn("stale-free-tier", q.id);
    }
  }

  const lessonFiles = await globby(LESSONS_GLOB);
  for (const file of lessonFiles) {
    const base = file.split("/").pop() ?? file;
    const { data } = matter(readFileSync(file, "utf8"));
    if (!data.updated) {
      report.fail("lesson-updated", `${base}: frontmatter missing updated date`);
    }
  }

  console.log(
    `Content lint: ${questions.length} questions, ${lessonFiles.length} lessons.`,
  );
  console.log(
    `  domain counts: ${JSON.stringify(counts)} (floors ${JSON.stringify(DOMAIN_QUESTION_FLOORS)})`,
  );
  console.log(
    `  ACC-04 coverage allowlist: ${ACC04_COVERAGE_ALLOWLIST.size}${ACC04_COVERAGE_ALLOWLIST.size > 0 ? ` (${[...ACC04_COVERAGE_ALLOWLIST].join(", ")})` : " (empty)"}`,
  );

  report.print();
  process.exit(report.hasFailures() ? 1 : 0);
}

main().catch((err) => {
  console.error("lint-content crashed:", err);
  process.exit(1);
});
