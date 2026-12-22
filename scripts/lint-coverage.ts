// Checks that the site covers the whole exam guide: its 19 task statements and every
// service on its list.
//
// What fails:
//   manifest          a statement that is missing, made up, or there twice
//   domain-matches    a statement under the wrong domain
//   lessons-nonempty  a statement without a lesson
//   questions-nonempty  a statement without a question
//   lesson-resolves   a lesson that does not exist
//   lesson-domain     a lesson from another domain that is not on CROSS_DOMAIN_LESSONS
//   topic-resolves    a topic without a question in that domain
//   topic-covered     a question whose topic no statement of its domain has
//   service-taught    a service no lesson names
//   service-asked     a service in no question and no right answer. A wrong option does
//                     not count.

import { globby } from "globby";
import matter from "gray-matter";
import { readFileSync } from "node:fs";
import { basename, extname } from "node:path";
import { fileURLToPath } from "node:url";
import { TASK_STATEMENTS } from "../src/data/blueprint";
import { ALL_SERVICES } from "../src/data/services/index";
import { ALL_QUESTIONS } from "../src/data/questions/index";
import { normalizeTopic } from "../src/lib/topics";
import { serviceNamePattern } from "./content-lib";

// In the order of the exam guide.
const EXPECTED_IDS: readonly string[] = [
  "1.1",
  "1.2",
  "1.3",
  "1.4",
  "2.1",
  "2.2",
  "2.3",
  "2.4",
  "3.1",
  "3.2",
  "3.3",
  "3.4",
  "3.5",
  "3.6",
  "3.7",
  "3.8",
  "4.1",
  "4.2",
  "4.3",
];

// Lessons that teach something from another domain on purpose. Any other pair like this is
// most likely a lesson under the wrong statement.
const CROSS_DOMAIN_LESSONS: ReadonlySet<string> = new Set<string>([
  "3.1:what-is-cloud-computing",
  "3.1:governance-and-compliance",
  "3.4:migration-and-the-caf",
  "3.8:monitoring-cloudwatch-cloudtrail",
  "4.3:monitoring-cloudwatch-cloudtrail",
]);

// globby wants forward slashes, on Windows too.
function resolveGlob(relative: string): string {
  return fileURLToPath(new URL(relative, import.meta.url)).replace(/\\/g, "/");
}

// The files src/content.config.ts loads.
const LESSONS_GLOB = [
  resolveGlob("../src/content/lessons/**/*.{md,mdx}"),
  `!${resolveGlob("../src/content/lessons/**/[A-Z]*")}`,
];

class Reporter {
  private failures = new Map<string, string[]>();
  private notes: string[] = [];

  fail(rule: string, detail: string): void {
    if (!this.failures.has(rule)) this.failures.set(rule, []);
    this.failures.get(rule)!.push(detail);
  }

  note(detail: string): void {
    this.notes.push(detail);
  }

  hasFailures(): boolean {
    return this.failures.size > 0;
  }

  print(): void {
    const full = !!process.env.LINT_FULL;

    if (this.notes.length > 0) {
      console.log("\nNotes (informational, non-blocking):");
      for (const n of this.notes) console.log(`  - ${n}`);
    }

    if (this.failures.size === 0) {
      console.log("\nPASS: every statement and every in-scope service has a lesson and a question.");
      return;
    }

    let total = 0;
    console.error("\nFAIL: hard coverage rule violations:");
    for (const [rule, items] of this.failures) {
      total += items.length;
      console.error(`  [${rule}] ${items.length}`);
      const cap = full ? items.length : 50;
      for (const d of items.slice(0, cap)) console.error(`      - ${d}`);
      if (items.length > cap)
        console.error(`      ... and ${items.length - cap} more`);
    }
    console.error(
      `\n${total} hard violation(s) across ${this.failures.size} rule(s).`,
    );
  }
}

// The domain each lesson says it belongs to.
async function loadLessons(): Promise<Map<string, number>> {
  const files = await globby(LESSONS_GLOB);
  const lessons = new Map<string, number>();
  for (const file of files) {
    const { data } = matter(readFileSync(file, "utf8"));
    lessons.set(basename(file, extname(file)), Number(data.domain));
  }
  return lessons;
}

// Without the frontmatter: the services listed there are what a lesson is tagged with, not
// what it teaches.
async function loadLessonProse(): Promise<string> {
  const files = await globby(LESSONS_GLOB);
  return files.map((f) => matter(readFileSync(f, "utf8")).content).join("\n");
}

async function main(): Promise<void> {
  const report = new Reporter();

  const lessons = await loadLessons();
  const topicKeysInDomain = new Map<number, Set<string>>([
    [1, new Set()],
    [2, new Set()],
    [3, new Set()],
    [4, new Set()],
  ]);
  for (const q of ALL_QUESTIONS) {
    topicKeysInDomain.get(q.domain)?.add(normalizeTopic(q.topic));
  }

  const expected = new Set(EXPECTED_IDS);
  const seen = new Set<string>();
  for (const ts of TASK_STATEMENTS) {
    if (seen.has(ts.id)) {
      report.fail("manifest", `duplicate task-statement id: ${ts.id}`);
    } else {
      seen.add(ts.id);
    }
    if (!expected.has(ts.id)) {
      report.fail("manifest", `unexpected task-statement id not in the 19: ${ts.id}`);
    }
  }
  for (const id of EXPECTED_IDS) {
    if (!seen.has(id)) {
      report.fail("manifest", `missing task-statement id: ${id}`);
    }
  }

  for (const ts of TASK_STATEMENTS) {
    const where = ts.id || "(unidentified statement)";

    const leadingDigit = Number.parseInt(ts.id.split(".")[0] ?? "", 10);
    if (leadingDigit !== ts.domain) {
      report.fail(
        "domain-matches",
        `${where}: id leads with domain ${leadingDigit} but domain field is ${ts.domain}`,
      );
    }

    if (ts.lessonSlugs.length === 0) {
      report.fail("lessons-nonempty", `${where}: lessonSlugs is empty`);
    }

    for (const slug of ts.lessonSlugs) {
      const lessonDomain = lessons.get(slug);
      if (lessonDomain === undefined) {
        report.fail(
          "lesson-resolves",
          `${where}: lessonSlug "${slug}" does not match any lesson file`,
        );
        continue;
      }
      if (lessonDomain !== ts.domain && !CROSS_DOMAIN_LESSONS.has(`${ts.id}:${slug}`)) {
        report.fail(
          "lesson-domain",
          `${where}: lesson "${slug}" is domain ${lessonDomain}, not ${ts.domain}, and is not on the cross-domain allowlist`,
        );
      }
    }

    // The same match the coverage page makes.
    const domainKeys = topicKeysInDomain.get(ts.domain) ?? new Set<string>();
    const authoredKeys = new Set(ts.topics.map(normalizeTopic));
    const resolvedQuestions = ALL_QUESTIONS.filter(
      (q) => q.domain === ts.domain && authoredKeys.has(normalizeTopic(q.topic)),
    );

    if (resolvedQuestions.length === 0) {
      report.fail(
        "questions-nonempty",
        `${where}: resolves to 0 questions (domain ${ts.domain} + ${ts.topics.length} authored topic(s))`,
      );
    }

    if (ts.topics.length === 0) {
      report.fail("topic-resolves", `${where}: topics is empty`);
    }
    for (const topic of ts.topics) {
      if (!domainKeys.has(normalizeTopic(topic))) {
        report.fail(
          "topic-resolves",
          `${where}: topic "${topic}" resolves to 0 questions in domain ${ts.domain}`,
        );
      }
    }
  }

  // Reported once per topic, with a count and one example.
  const authoredKeysInDomain = new Map<number, Set<string>>([
    [1, new Set()],
    [2, new Set()],
    [3, new Set()],
    [4, new Set()],
  ]);
  for (const ts of TASK_STATEMENTS) {
    const keys = authoredKeysInDomain.get(ts.domain);
    if (!keys) continue;
    for (const topic of ts.topics) keys.add(normalizeTopic(topic));
  }

  const orphanTopics = new Map<string, { label: string; domain: number; ids: string[] }>();
  for (const q of ALL_QUESTIONS) {
    const key = normalizeTopic(q.topic);
    if (authoredKeysInDomain.get(q.domain)?.has(key)) continue;
    const groupKey = `${q.domain}:${key}`;
    const group = orphanTopics.get(groupKey);
    if (group) group.ids.push(q.id);
    else orphanTopics.set(groupKey, { label: q.topic, domain: q.domain, ids: [q.id] });
  }
  for (const { label, domain, ids } of orphanTopics.values()) {
    report.fail(
      "topic-covered",
      `topic "${label}" (domain ${domain}) matches no task statement in domain ${domain}: ${ids.length} question(s), e.g. ${ids[0]}`,
    );
  }

  const prose = await loadLessonProse();
  const asked = ALL_QUESTIONS.map((q) => {
    const correct = new Set(q.correct);
    return [q.stem, ...q.options.filter((o) => correct.has(o.id)).map((o) => o.text)].join("\n");
  });
  for (const service of ALL_SERVICES) {
    const pattern = serviceNamePattern(service);
    if (!pattern.test(prose)) {
      report.fail("service-taught", `${service.name} is in scope but no lesson names it`);
    }
    if (!asked.some((text) => pattern.test(text))) {
      report.fail("service-asked", `${service.name} is in scope but no question asks about it`);
    }
  }

  console.log(
    `Coverage lint: ${TASK_STATEMENTS.length} statements, ${EXPECTED_IDS.length} expected (manifest), ${lessons.size} lesson slugs, ${ALL_QUESTIONS.length} questions.`,
  );

  report.print();
  process.exit(report.hasFailures() ? 1 : 0);
}

main();
