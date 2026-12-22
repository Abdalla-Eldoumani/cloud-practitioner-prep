// Checks the service catalog and the comparison tables.
//
// What fails:
//   a service without a purpose, a time to use it, a domain, a source, or a date
//   a source that is not a current AWS page
//   two services with one id or one name
//   a related or compared service that does not exist
//   a comparison with a missing cell or without a date
//   a service that is not on the exam's list, or one from the list that is missing. The
//   second is a note unless CATALOG_COMPLETE=1 is set, as it is in CI.
//
// Whether the pages still answer is checked by `npm run lint:links:live`.

import {
  AWS_HOSTS,
  HISTORICAL_MARKERS,
  loadServices,
  parseUrl,
} from "./content-lib";
import { COMPARE_GROUPS } from "../src/data/services/compare";
import { EXPECTED_IDS } from "../src/data/services/expected-manifest";
import { serviceById } from "../src/data/services/index";

const VALID_DOMAINS: ReadonlySet<number> = new Set([1, 2, 3, 4]);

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
      console.log("\nPASS: every hard catalog rule holds.");
      return;
    }

    let total = 0;
    console.error("\nFAIL: hard catalog rule violations:");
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

function main(): void {
  const services = loadServices();
  const report = new Reporter();

  const ids = new Set<string>();
  const idSeen = new Map<string, true>();
  const nameSeen = new Map<string, string>();

  for (const s of services) {
    const where = s.id || s.name || "(unnamed entry)";

    if (!s.purpose || s.purpose.trim() === "") {
      report.fail("purpose", `${where}: missing purpose`);
    }
    if (!s.whenToUse || s.whenToUse.trim() === "") {
      report.fail("whenToUse", `${where}: missing whenToUse`);
    }

    if (!VALID_DOMAINS.has(s.domain)) {
      report.fail("domain", `${where}: domain ${s.domain} not in {1,2,3,4}`);
    }

    const url = s.reference?.url;
    if (!url || url.trim() === "") {
      report.fail("reference", `${where}: missing reference.url`);
    } else {
      const parsed = parseUrl(url);
      if (!parsed) {
        report.fail("reference", `${where}: malformed reference.url (${url})`);
      } else if (!AWS_HOSTS.has(parsed.host)) {
        report.fail("reference", `${where}: non-AWS host ${parsed.host} (${url})`);
      } else if (HISTORICAL_MARKERS.some((re) => re.test(url))) {
        report.fail("reference", `${where}: historical-reference page (${url})`);
      }
    }

    if (!s.lastVerified || s.lastVerified.trim() === "") {
      report.fail("lastVerified", `${where}: missing lastVerified`);
    }

    if (idSeen.has(s.id)) {
      report.fail("id-unique", `duplicate service id: ${s.id}`);
    } else {
      idSeen.set(s.id, true);
    }
    ids.add(s.id);

    if (nameSeen.has(s.name)) {
      report.fail(
        "name-unique",
        `duplicate service name: "${s.name}" (${s.id} and ${nameSeen.get(s.name)})`,
      );
    } else {
      nameSeen.set(s.name, s.id);
    }
  }

  // A second pass, so that a service can point at one further down.
  for (const s of services) {
    for (const ref of s.relatedServices ?? []) {
      if (!serviceById(ref)) {
        report.fail(
          "related-services",
          `${s.id}: relatedServices references unknown id "${ref}"`,
        );
      }
    }
  }

  const expected = new Set(EXPECTED_IDS);
  const enforceComplete = !!process.env.CATALOG_COMPLETE;
  for (const id of ids) {
    if (!expected.has(id)) {
      report.fail(
        "completeness",
        `unexpected service id not in manifest: ${id}`,
      );
    }
  }
  const missing = EXPECTED_IDS.filter((id) => !ids.has(id));
  if (missing.length > 0) {
    if (enforceComplete) {
      for (const id of missing) {
        report.fail("completeness", `missing in-scope service: ${id}`);
      }
    } else {
      report.note(
        `completeness: ${services.length}/${expected.size} expected services authored, ${missing.length} not yet present (informational; set CATALOG_COMPLETE=1 to enforce — the closing plan does).`,
      );
    }
  }

  for (const g of COMPARE_GROUPS) {
    const where = g.id || g.title || "(untitled group)";

    if (!g.serviceIds || g.serviceIds.length === 0) {
      report.fail("compare", `${where}: serviceIds is empty`);
    }
    for (const sid of g.serviceIds ?? []) {
      if (!serviceById(sid)) {
        report.fail(
          "compare",
          `${where}: serviceIds references unknown id "${sid}"`,
        );
      }
    }
    for (const row of g.rows ?? []) {
      for (const sid of g.serviceIds ?? []) {
        const cell = row.cells?.[sid];
        if (cell === undefined || cell.trim() === "") {
          report.fail(
            "compare",
            `${where}: row "${row.axis}" is missing a cell for "${sid}"`,
          );
        }
      }
    }
    if (!g.lastVerified || g.lastVerified.trim() === "") {
      report.fail("compare", `${where}: missing lastVerified`);
    }
  }

  console.log(
    `Catalog lint: ${services.length} services, ${expected.size} expected (manifest), ${COMPARE_GROUPS.length} compare groups.`,
  );

  report.print();
  process.exit(report.hasFailures() ? 1 : 0);
}

main();
