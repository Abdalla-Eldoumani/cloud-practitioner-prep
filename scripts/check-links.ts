// Checks every web address the site cites: in the question bank, the catalog, the run cards,
// and the lessons.
//
// Offline it only looks at the address: well formed, on an AWS host, and not one AWS keeps
// for historical reference. An address that fails is never opened.
//
// With --live it opens each page too. A page that is gone (404, 410), that moved to another
// path, or that carries AWS's "for historical reference" banner fails. AWS often turns
// scripts away (403, 405) or slows them down (429). Those and server errors are tried again
// and then let through, since none of them means the page is gone.
//
// Behind a proxy that inspects HTTPS, run it with NODE_OPTIONS=--use-system-ca.

import {
  AWS_HOSTS,
  HISTORICAL_MARKERS,
  catalogRefUrls,
  extractMdxLinks,
  parseUrl,
  questionRefUrls,
  runRefUrls,
} from "./content-lib";

interface Failure {
  url: string;
  reason: string;
}

// An old address that sends you to another path still answers, but the page has moved.
function samePath(from: URL, to: URL): boolean {
  const strip = (p: string) => p.replace(/\/+$/, "");
  return from.host === to.host && strip(from.pathname) === strip(to.pathname);
}

async function main(): Promise<void> {
  const live = process.argv.includes("--live");

  const all = [
    ...questionRefUrls(),
    ...catalogRefUrls(),
    ...runRefUrls(),
    ...(await extractMdxLinks()),
  ];
  const distinct = [...new Set(all)].sort();

  const failures: Failure[] = [];

  const fetchable: URL[] = [];
  for (const raw of distinct) {
    const parsed = parseUrl(raw);
    if (!parsed) {
      failures.push({ url: raw, reason: "malformed URL" });
      continue;
    }
    if (!AWS_HOSTS.has(parsed.host)) {
      failures.push({ url: raw, reason: `non-AWS host: ${parsed.host}` });
      continue;
    }
    if (HISTORICAL_MARKERS.some((re) => re.test(raw))) {
      failures.push({ url: raw, reason: "historical-reference page" });
      continue;
    }
    fetchable.push(parsed);
  }

  if (live) {
    const TRANSIENT = new Set([408, 425, 429, 500, 502, 503, 504]);
    const GONE = new Set([404, 410]);
    const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

    for (const url of fetchable) {
      let res: Response | null = null;
      let netError = "";
      // Three tries, so that one bad moment does not fail a good link.
      for (let attempt = 0; attempt < 3; attempt++) {
        if (attempt > 0) await sleep(400 * attempt);
        try {
          res = await fetch(url.href, { method: "GET", redirect: "manual" });
        } catch (err) {
          res = null;
          netError = err instanceof Error ? err.message : String(err);
          continue;
        }
        if (!TRANSIENT.has(res.status)) break;
      }

      if (res === null) {
        failures.push({ url: url.href, reason: `fetch failed: ${netError}` });
        continue;
      }
      if (GONE.has(res.status)) {
        failures.push({ url: url.href, reason: `HTTP ${res.status}` });
        continue;
      }
      if (res.status >= 300 && res.status < 400) {
        const location = res.headers.get("location");
        const target = location ? parseUrl(new URL(location, url).href) : null;
        if (!target || !samePath(url, target)) {
          failures.push({
            url: url.href,
            reason: `redirect to a different path (${location ?? "no location"}), so the page may have moved`,
          });
        }
        continue;
      }
      // AWS archives pages in place: the address keeps answering, and only the text says the
      // page is historical.
      if (res.ok) {
        let body = "";
        try {
          body = await res.text();
        } catch {
          body = "";
        }
        if (/for historical reference/i.test(body)) {
          failures.push({
            url: url.href,
            reason: "page body carries the AWS historical-reference banner",
          });
        }
      }
    }
  }

  const mode = live ? "live" : "offline";
  console.log(
    `Link check (${mode}): ${distinct.length} distinct URLs from ${all.length} references.`,
  );

  if (failures.length === 0) {
    console.log(`PASS: every URL is on an official AWS host and well-formed${live ? " and reachable" : ""}.`);
    process.exit(0);
  }

  console.error(`\nFAIL: ${failures.length} link problem(s):\n`);
  for (const f of failures) {
    console.error(`  - ${f.reason}\n      ${f.url}`);
  }
  console.error(`\n${failures.length} link problem(s).`);
  process.exit(1);
}

main().catch((err) => {
  console.error("check-links crashed:", err);
  process.exit(1);
});
