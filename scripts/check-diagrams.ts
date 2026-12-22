// Checks the drawings in the lessons. It finds them by file name, so a new one is checked
// without being added to a list.
//
// Every src/components/diagrams/<Name>Diagram.tsx exports the component and a `meta`:
//
//   export const meta = {
//     lessonSlug: string;          // the lesson it belongs to
//     check: KnowledgeCheckDatum;  // the question under it
//     serviceIds?: string[];       // only on the map of core services
//   };
//
// What fails:
//   discover              a drawing without a lesson or a question in its meta
//   embed                 its lesson does not import it, or uses it without a client
//                         directive
//   accessible-name       it does not use DiagramFigure, or has no title
//   no-raw-hex            a hex colour in the source instead of a token
//   key-consistency       a question whose right answers are not among its options, or
//                         whose text names an option by letter or position
//   service-labels-resolve  a service id that is not in the catalog
//
// Run with `npm run check:diagrams`.

import { globby } from "globby";
import matter from "gray-matter";
import { basename } from "node:path";
import { readFileSync } from "node:fs";
import { fileURLToPath, pathToFileURL } from "node:url";
import { OPTION_LETTER_RE } from "./content-lib";
import { serviceById } from "../src/data/services/index";
import type { KnowledgeCheckDatum } from "../src/components/diagrams/KnowledgeCheck";

// globby wants forward slashes, on Windows too.
function resolveGlob(relative: string): string {
  return fileURLToPath(new URL(relative, import.meta.url)).replace(/\\/g, "/");
}

const DIAGRAMS_GLOB = resolveGlob("../src/components/diagrams/*Diagram.tsx");
const LESSONS_DIR = resolveGlob("../src/content/lessons");

interface DiagramMeta {
  lessonSlug?: unknown;
  check?: unknown;
  serviceIds?: unknown;
}

class Reporter {
  private failures = new Map<string, string[]>();

  fail(rule: string, detail: string): void {
    if (!this.failures.has(rule)) this.failures.set(rule, []);
    this.failures.get(rule)!.push(detail);
  }

  hasFailures(): boolean {
    return this.failures.size > 0;
  }

  print(): void {
    if (this.failures.size === 0) {
      console.log(
        "\nPASS: every diagram module exports a valid meta, is embedded in its lesson with an accessible name, uses tokens only, and carries an internally consistent knowledge-check.",
      );
      return;
    }
    let total = 0;
    console.error("\nFAIL: diagram contract violations:");
    for (const [rule, items] of this.failures) {
      total += items.length;
      console.error(`  [${rule}] ${items.length}`);
      for (const d of items) console.error(`      - ${d}`);
    }
    console.error(
      `\n${total} violation(s) across ${this.failures.size} rule(s).`,
    );
  }
}

// Three or six hex digits after a #, so that an anchor like #callout-1 does not count.
const RAW_HEX_RE = /#(?:[0-9a-fA-F]{3}|[0-9a-fA-F]{6})\b/;

function checkKey(report: Reporter, name: string, check: unknown): void {
  if (typeof check !== "object" || check === null) {
    report.fail("key-consistency", `${name}: meta.check is not an object`);
    return;
  }
  const datum = check as Partial<KnowledgeCheckDatum>;
  const options = Array.isArray(datum.options) ? datum.options : [];
  const correct = Array.isArray(datum.correct) ? datum.correct : [];

  if (options.length === 0) {
    report.fail("key-consistency", `${name}: meta.check.options is empty`);
  }
  const ids = options.map((o) => o?.id);
  if (new Set(ids).size !== ids.length) {
    report.fail("key-consistency", `${name}: duplicate option id in meta.check`);
  }
  if (correct.length === 0) {
    report.fail("key-consistency", `${name}: meta.check.correct is empty`);
  }
  const idSet = new Set(ids);
  for (const id of correct) {
    if (!idSet.has(id)) {
      report.fail(
        "key-consistency",
        `${name}: correct id "${id}" is not one of the option ids`,
      );
    }
  }
  // Options are shuffled, so "option b" would point at the wrong one.
  for (const o of options) {
    if (typeof o?.text === "string" && OPTION_LETTER_RE.test(o.text)) {
      report.fail(
        "key-consistency",
        `${name}: option text uses an option-letter/positional reference: "${o.text}"`,
      );
    }
  }
  if (
    typeof datum.explanation === "string" &&
    OPTION_LETTER_RE.test(datum.explanation)
  ) {
    report.fail(
      "key-consistency",
      `${name}: explanation uses an option-letter/positional reference`,
    );
  }
}

async function main(): Promise<void> {
  const report = new Reporter();

  const moduleFiles = await globby(DIAGRAMS_GLOB);

  if (moduleFiles.length === 0) {
    console.log(
      "Diagram contract: no diagram modules yet (glob src/components/diagrams/*Diagram.tsx is empty); every rule is vacuous.",
    );
    report.print();
    process.exit(0);
  }

  for (const file of moduleFiles) {
    const name = basename(file, ".tsx");
    const source = readFileSync(file, "utf8");

    // ---- no-raw-hex ----
    if (RAW_HEX_RE.test(source)) {
      const hit = source.match(RAW_HEX_RE)?.[0] ?? "(hex)";
      report.fail("no-raw-hex", `${name}: raw hex color literal ${hit}`);
    }

    // ---- accessible-name ----
    const usesFigure = /\bDiagramFigure\b/.test(source);
    if (!usesFigure) {
      report.fail(
        "accessible-name",
        `${name}: does not reference DiagramFigure (the shared accessibility shell)`,
      );
    }
    // Any title= counts, an expression as well as a string.
    const hasNameToken =
      /\btitle\s*=\s*[{"']/.test(source) ||
      /\baria-label\s*=/.test(source) ||
      /<title[\s>]/.test(source);
    if (!hasNameToken) {
      report.fail(
        "accessible-name",
        `${name}: no accessible-name token (a title= prop, aria-label, or <title>)`,
      );
    }

    // ---- discover ----
    let meta: DiagramMeta | undefined;
    try {
      const mod = await import(pathToFileURL(file).href);
      meta = mod.meta as DiagramMeta | undefined;
    } catch (err) {
      report.fail(
        "discover",
        `${name}: failed to import module (${(err as Error).message})`,
      );
      continue;
    }
    if (!meta || typeof meta !== "object") {
      report.fail("discover", `${name}: missing a named meta export`);
      continue;
    }
    const lessonSlug =
      typeof meta.lessonSlug === "string" ? meta.lessonSlug : undefined;
    if (!lessonSlug) {
      report.fail("discover", `${name}: meta.lessonSlug is missing or not a string`);
    }
    if (meta.check === undefined) {
      report.fail("discover", `${name}: meta.check is missing`);
    }

    // ---- key-consistency ----
    if (meta.check !== undefined) {
      checkKey(report, name, meta.check);
    }

    // ---- embed ----
    if (lessonSlug) {
      const lessonPath = `${LESSONS_DIR}/${lessonSlug}.mdx`;
      let body: string;
      try {
        const raw = readFileSync(lessonPath, "utf8");
        body = matter(raw).content; // frontmatter off
      } catch {
        report.fail(
          "embed",
          `${name}: target lesson "${lessonSlug}.mdx" not found`,
        );
        body = "";
      }
      if (body) {
        // The default import, with or without named ones after it.
        const importRe = new RegExp(
          `import\\s+${name}\\b[^;]*from\\s+["']@/components/diagrams/${name}["']`,
        );
        if (!importRe.test(body)) {
          report.fail(
            "embed",
            `${name}: lesson "${lessonSlug}.mdx" does not import ${name} from "@/components/diagrams/${name}"`,
          );
        }
        const usageRe = new RegExp(`<${name}\\b[^>]*\\bclient:`);
        if (!usageRe.test(body)) {
          report.fail(
            "embed",
            `${name}: lesson "${lessonSlug}.mdx" does not use <${name} ... client:...>`,
          );
        }
      }
    }

    // ---- service-labels-resolve ----
    if (meta.serviceIds !== undefined) {
      if (!Array.isArray(meta.serviceIds)) {
        report.fail(
          "service-labels-resolve",
          `${name}: meta.serviceIds is present but not an array`,
        );
      } else {
        for (const id of meta.serviceIds) {
          if (typeof id !== "string" || serviceById(id) === undefined) {
            report.fail(
              "service-labels-resolve",
              `${name}: serviceId "${String(id)}" does not resolve to a catalog service`,
            );
          }
        }
      }
    }
  }

  console.log(
    `Diagram contract: discovered ${moduleFiles.length} diagram module(s); asserted discover / embed / accessible-name / no-raw-hex / key-consistency / service-labels-resolve.`,
  );
  report.print();
  process.exit(report.hasFailures() ? 1 : 0);
}

main();
