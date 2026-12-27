// Checks the question bank and the dates on the lessons.
//
// What fails:
//   floor            a domain with fewer questions than DOMAIN_QUESTION_FLOORS
//   lastVerified     a question without the date it was checked against AWS
//   lesson-updated   a lesson without a date
//   duplicate-stem   two questions in the same words
//   repeat           two questions with the same answer and much the same words
//   option-letter    an explanation that names an option by letter or position
//   domain-tag       a domain that does not exist, or not the one in the file's name
//   wrong-options    an explanation that says nothing about one of the wrong options
//   rationale-map    reasons for some of the wrong options and not for all
//
// What only warns:
//   stale-free-tier  "12-month free tier", which AWS changed in 2025
//   no-reason        a wrong option whose reason the site cannot find in the explanation, so
//                    somebody who picks it gets the whole paragraph

import { globby } from "globby";
import matter from "gray-matter";
import { readFileSync } from "node:fs";
import { pathToFileURL } from "node:url";
import {
  OPTION_LETTER_RE,
  Reporter,
  countByDomain,
  incorrectOptionTokens,
  loadQuestions,
  resolveGlob,
} from "./content-lib";
import { DOMAIN_QUESTION_FLOORS } from "../src/lib/constants";
import { aboutOption } from "../src/lib/run";
import type { Domain, Question } from "../src/lib/types";

const VALID_DOMAINS: ReadonlySet<number> = new Set([1, 2, 3, 4]);
const LESSONS_GLOB = resolveGlob("../src/content/lessons/*.mdx");
const QUESTION_FILES_GLOB = resolveGlob("../src/data/questions/domain-*.ts");

const COMMON = new Set(
  "a an the and or for with are is be to of in on at by it its that this which what who how when where does do has have can will would should their they them your you one two choose from as not than then into each any all no so if aws amazon service services use uses using used team company option statement correct following want wants need needs".split(
    " ",
  ),
);

function stemWords(stem: string): Set<string> {
  const words = stem.toLowerCase().match(/[a-z0-9]{2,}/g) ?? [];
  return new Set(words.filter((w) => !COMMON.has(w)).map((w) => w.replace(/(?:ing|ed|es|s|ions?|ly)$/, "")));
}

function rightAnswer(q: Question): string {
  return q.options
    .filter((o) => q.correct.includes(o.id))
    .map((o) => o.text.toLowerCase().replace(/\s*\([^)]*\)|\.$/g, ""))
    .sort()
    .join("|");
}

// Pairs that ask the same thing: one right answer, and a quarter of the words shared.
function repeats(questions: readonly Question[]): [string, string][] {
  const read = questions.map((q) => ({ id: q.id, answer: rightAnswer(q), words: stemWords(q.stem) }));
  return read.flatMap((a, i) =>
    read.slice(i + 1).flatMap((b): [string, string][] => {
      if (a.answer !== b.answer) return [];
      const both = a.words.intersection(b.words).size;
      return both / (a.words.size + b.words.size - both) >= 0.25 ? [[a.id, b.id]] : [];
    }),
  );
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
  const report = new Reporter("question bank");

  const counts = countByDomain(questions);
  for (const domainKey of Object.keys(DOMAIN_QUESTION_FLOORS)) {
    const d = Number(domainKey) as Domain;
    const have = counts[d] ?? 0;
    const floor = DOMAIN_QUESTION_FLOORS[d];
    if (have < floor) {
      report.fail("floor", `domain ${d}: ${have} questions, below floor ${floor}`);
    }
  }

  for (const [a, b] of repeats(questions)) {
    report.fail("repeat", `${a} and ${b} ask the same thing`);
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
    const explanationLower = q.explanation.toLowerCase();
    const tokensByOption = incorrectOptionTokens(q);
    for (const [optionId, tokens] of Object.entries(tokensByOption)) {
      if (tokens.length === 0) continue;
      const covered = tokens.some((t) => explanationLower.includes(t));
      if (!covered) {
        report.fail(
          "wrong-options",
          `${q.id}: explanation does not name distractor "${optionId}" (none of: ${tokens.slice(0, 6).join(", ")})`,
        );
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
    }

    for (const opt of q.options) {
      if (!q.correct.includes(opt.id) && !aboutOption(q, opt.id)) {
        report.warn("no-reason", `${q.id}: ${opt.text}`);
      }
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

  report.finish();
}

main().catch((err) => {
  console.error("lint-content crashed:", err);
  process.exit(1);
});
