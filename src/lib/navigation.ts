// What the search box can find, and how it matches. This is kept apart from the component
// so the check can run the same code and confirm that every entry opens a real page.

import type { Domain, Run, ServiceEntry } from "./types";

// `keywords` are other words people type: "mock" finds the exam.
export interface NavTarget {
  id: string;
  label: string;
  href: string;
  group: "navigate";
  keywords?: string[];
}

// Title and description only. The body is MDX, and indexing it would turn up import
// paths.
export interface LessonIndexEntry {
  slug: string;
  title: string;
  description: string;
  domain: Domain;
  href: string;
  group: "lesson";
}

// Services have no page of their own, so `href` opens the list with the name already typed
// in.
export interface ServiceIndexEntry {
  id: string;
  name: string;
  href: string;
  group: "service";
  keywords: string;
}

// One run of the seven days. `keywords` holds its promise and its card titles, so
// a search for "fargate" finds the run that teaches it.
export interface RunIndexEntry {
  slug: string;
  title: string;
  day: number;
  href: string;
  group: "run";
  keywords: string;
}

export type CommandItem = NavTarget | RunIndexEntry | LessonIndexEntry | ServiceIndexEntry;

// More than the header shows: every kind of practice, and every page about the exam.
export const NAV_TARGETS: NavTarget[] = [
  { id: "go-home", label: "The week", href: "/", group: "navigate", keywords: ["home", "start", "plan", "days"] },
  { id: "go-learn", label: "Lessons", href: "/learn", group: "navigate", keywords: ["lessons", "study", "learn"] },
  { id: "go-practice", label: "Practice", href: "/practice", group: "navigate", keywords: ["practice", "quiz", "questions"] },
  { id: "go-exam", label: "Full mock exam", href: "/practice/exam", group: "navigate", keywords: ["mock", "test", "timed"] },
  { id: "go-review", label: "Your mistakes", href: "/practice/review", group: "navigate", keywords: ["review", "missed", "flagged"] },
  { id: "go-drill", label: "Weak spots", href: "/practice/drill", group: "navigate", keywords: ["drill", "weak", "adaptive"] },
  { id: "go-flashcards", label: "Flashcards", href: "/practice/flashcards", group: "navigate", keywords: ["cards", "recall", "flashcards"] },
  { id: "go-catalog", label: "Services", href: "/catalog", group: "navigate", keywords: ["services", "glossary", "catalog"] },
  { id: "go-coverage", label: "What the exam covers", href: "/coverage", group: "navigate", keywords: ["coverage", "blueprint", "domains"] },
  { id: "go-cheat-sheet", label: "Cheat sheets", href: "/cheat-sheet", group: "navigate", keywords: ["cheatsheet", "summary", "cheat sheet"] },
  { id: "go-progress", label: "Your progress", href: "/progress", group: "navigate", keywords: ["progress", "readiness", "score"] },
  { id: "go-exam-day", label: "Exam day", href: "/exam-day", group: "navigate", keywords: ["exam day", "format", "scaled score"] },
  { id: "go-about", label: "About this site", href: "/about", group: "navigate", keywords: ["about", "sources"] },
];

// Written out here instead of imported from astro:content, so the check can run without
// Astro.
interface LessonCollectionEntry {
  id: string;
  data: {
    title: string;
    description: string;
    domain: Domain;
    draft: boolean;
  };
}

export function buildLessonIndex(
  lessons: LessonCollectionEntry[],
): LessonIndexEntry[] {
  return lessons
    .filter((l) => !l.data.draft)
    .map((l) => ({
      slug: l.id,
      title: l.data.title,
      description: l.data.description,
      domain: l.data.domain,
      href: `/learn/${l.id}`,
      group: "lesson" as const,
    }));
}

// The fields the service list searches too. Purpose is left out because its words match
// half the list; related terms are in so that "object storage" finds Amazon S3.
function serviceKeywords(s: ServiceEntry): string {
  return [
    s.name,
    s.shortName ?? "",
    ...(s.aliases ?? []),
    s.category,
    ...(s.relatedTerms ?? []),
  ]
    .join(" ")
    .toLowerCase();
}

export function buildServiceIndex(
  services: ServiceEntry[],
): ServiceIndexEntry[] {
  return services.map((s) => ({
    id: s.id,
    name: s.name,
    href: `/catalog?q=${encodeURIComponent(s.name)}`,
    group: "service" as const,
    keywords: serviceKeywords(s),
  }));
}

export function buildRunIndex(runs: readonly Run[]): RunIndexEntry[] {
  return runs.map((r) => ({
    slug: r.slug,
    title: r.title,
    day: r.day,
    href: `/run/${r.slug}`,
    group: "run" as const,
    keywords: [r.title, r.promise, ...r.cards.map((c) => c.title), ...r.cards.flatMap((c) => (c.rows ?? []).map(([term]) => term))]
      .join(" ")
      .toLowerCase(),
  }));
}

export function haystack(item: CommandItem): string {
  switch (item.group) {
    case "navigate":
      return [item.label, ...(item.keywords ?? [])].join(" ").toLowerCase();
    case "lesson":
      return [item.title, item.description].join(" ").toLowerCase();
    case "run":
    case "service":
      return item.keywords;
  }
}

// Order is kept, so the marked row does not jump around while you type.
export function filterCommands<T extends CommandItem>(
  query: string,
  items: T[],
): T[] {
  const needle = query.trim().toLowerCase();
  if (needle === "") return items;
  return items.filter((item) => haystack(item).includes(needle));
}

// The AWS pages the exam-day page cites. The link check does not read .astro files, so
// the navigation check covers these.
export const EXAM_DAY_CITATIONS: { id: string; url: string; label: string }[] = [
  {
    id: "cert-landing",
    url: "https://aws.amazon.com/certification/certified-cloud-practitioner/",
    label: "The certification page",
  },
  {
    id: "before-testing",
    url: "https://aws.amazon.com/certification/policies/before-testing/",
    label: "Booking, moving, and extra time",
  },
  {
    id: "during-testing",
    url: "https://aws.amazon.com/certification/policies/during-testing/",
    label: "ID, checking in, and breaks",
  },
  {
    id: "after-testing",
    url: "https://aws.amazon.com/certification/policies/after-testing/",
    label: "Results and retakes",
  },
  {
    id: "exam-guides",
    url: "https://docs.aws.amazon.com/aws-certification/latest/cloud-practitioner-02/cloud-practitioner-02.html",
    label: "The exam guide",
  },
];
