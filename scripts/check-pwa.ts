// Checks that the built site can be installed, works offline, and asks before it updates.
// It reads dist/, so it runs after `npm run build`, and a missing dist/ is a failure.
//
// What fails:
//   dist-present          no build to look at
//   manifest-valid        a manifest without what a browser needs to offer an install
//   icons-exist           no 192, 512, or maskable icon, or one that is not on disk
//   sw-emitted            no worker
//   precache-covers       pages, scripts, styles, or fonts missing from the saved files
//   precache-answers      the 404 page among the saved files. The host sends it with an
//                         error status, and one error stops the install.
//   register-type-prompt  a worker that takes over on its own instead of asking
//   cleanup-outdated      a worker that keeps the files of old versions
//   links-with-a-query    a worker that does not know /catalog?q=... is /catalog, or that
//                         answers an unknown address with a saved page
//   island-mounted        no notice about new versions in the layout
//   manifest-linked       pages that do not link the manifest
//
// Run with `npm run check:pwa`.

import { globby } from "globby";
import { existsSync, readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

// globby wants forward slashes, on Windows too.
function resolveGlob(relative: string): string {
  return fileURLToPath(new URL(relative, import.meta.url)).replace(/\\/g, "/");
}

const DIST_ROOT = resolveGlob("../dist");
const DIST_INDEX = `${DIST_ROOT}/index.html`;
const SW_PATH = `${DIST_ROOT}/sw.js`;
const WORKBOX_GLOB = `${DIST_ROOT}/workbox-*.js`;
const MANIFEST_WEBMANIFEST_GLOB = `${DIST_ROOT}/*.webmanifest`;
const MANIFEST_JSON = `${DIST_ROOT}/manifest.json`;
const ASTRO_CONFIG = resolveGlob("../astro.config.mjs");
const BASE_LAYOUT = resolveGlob("../src/layouts/BaseLayout.astro");

const REQUIRED_MANIFEST_FIELDS = [
  "name",
  "short_name",
  "start_url",
  "scope",
  "display",
  "theme_color",
  "background_color",
] as const;

interface ManifestIcon {
  src?: unknown;
  sizes?: unknown;
  purpose?: unknown;
}

interface Manifest {
  [key: string]: unknown;
  icons?: unknown;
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
        "\nPASS: the build is installable (valid manifest + icons on disk), offline-capable (the service worker precache covers the HTML, the island JS, the CSS, and the fonts), and prompt-mode updatable (the lifecycle config + the mounted reload prompt).",
      );
      return;
    }
    let total = 0;
    console.error("\nFAIL: PWA build-contract violations:");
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

// The list is written into sw.js or a file next to it, as { url, revision } pairs.
function precacheUrls(sources: string[]): string[] {
  const urls: string[] = [];
  const re = /url\s*:\s*"((?:[^"\\]|\\.)*)"/g;
  for (const source of sources) {
    for (const m of source.matchAll(re)) {
      if (typeof m[1] === "string") urls.push(m[1]);
    }
  }
  return urls;
}

async function main(): Promise<void> {
  const report = new Reporter();

  // ---- dist-present ----
  const webmanifests = await globby(MANIFEST_WEBMANIFEST_GLOB);
  let manifestPath: string | undefined = webmanifests[0];
  if (!manifestPath && existsSync(MANIFEST_JSON)) manifestPath = MANIFEST_JSON;

  if (!existsSync(DIST_INDEX) || !manifestPath) {
    report.fail(
      "dist-present",
      "dist/ not found or empty — run `npm run build` before `npm run check:pwa` (this gate asserts over the built output)",
    );
    report.print();
    process.exit(1);
  }

  // ---- manifest-valid ----
  let manifest: Manifest | undefined;
  try {
    manifest = JSON.parse(readFileSync(manifestPath, "utf8")) as Manifest;
  } catch (err) {
    report.fail(
      "manifest-valid",
      `${manifestPath}: not valid JSON (${(err as Error).message})`,
    );
  }

  let icons: ManifestIcon[] = [];
  let manifestName = "(unparsed)";
  if (manifest) {
    for (const field of REQUIRED_MANIFEST_FIELDS) {
      const value = manifest[field];
      if (typeof value !== "string" || value.trim() === "") {
        report.fail(
          "manifest-valid",
          `manifest field "${field}" is missing or empty`,
        );
      }
    }
    if (typeof manifest.name === "string") manifestName = manifest.name;
    if (!Array.isArray(manifest.icons) || manifest.icons.length === 0) {
      report.fail("manifest-valid", "manifest icons[] is missing or empty");
    } else {
      icons = manifest.icons as ManifestIcon[];
    }
  }

  // ---- icons-exist ----
  if (icons.length > 0) {
    const sizesSet = new Set<string>();
    let hasMaskable = false;
    for (const icon of icons) {
      if (typeof icon.sizes === "string") sizesSet.add(icon.sizes);
      if (
        typeof icon.purpose === "string" &&
        icon.purpose.split(/\s+/).includes("maskable")
      ) {
        hasMaskable = true;
      }
      if (typeof icon.src !== "string" || icon.src.trim() === "") {
        report.fail("icons-exist", "an icon entry has no src");
        continue;
      }
      const rel = icon.src.replace(/^\//, "");
      if (!existsSync(`${DIST_ROOT}/${rel}`)) {
        report.fail(
          "icons-exist",
          `manifest icon "${icon.src}" does not exist on disk under dist/`,
        );
      }
    }
    const has = (target: string): boolean =>
      [...sizesSet].some((s) => s.split(/\s+/).includes(target));
    if (!has("192x192")) {
      report.fail("icons-exist", "no 192x192 icon (install-critical)");
    }
    if (!has("512x512")) {
      report.fail("icons-exist", "no 512x512 icon (install-critical)");
    }
    if (!hasMaskable) {
      report.fail(
        "icons-exist",
        "no icon with purpose maskable (the adaptive-shape install icon)",
      );
    }
  }

  // ---- sw-emitted ----
  const swExists = existsSync(SW_PATH);
  if (!swExists) {
    report.fail("sw-emitted", "dist/sw.js was not emitted");
  }
  const workboxFiles = await globby(WORKBOX_GLOB);
  if (workboxFiles.length === 0) {
    report.fail("sw-emitted", "no dist/workbox-*.js runtime sibling was emitted");
  }

  // ---- precache-covers ----
  const swSource = swExists ? readFileSync(SW_PATH, "utf8") : "";
  const workboxSource = workboxFiles
    .map((f) => readFileSync(f, "utf8"))
    .join("\n");
  const urls = precacheUrls([swSource, workboxSource]);
  const precacheCount = urls.length;
  if (urls.length === 0) {
    report.fail(
      "precache-covers",
      "no precache entry list found in sw.js or the workbox sibling (the precache must be discoverable)",
    );
  } else {
    // Pages are saved without an extension ("about", "cheat-sheet/4") and found through
    // directoryIndex, so they cannot be looked for by name like the rest.
    const assetClasses: Array<[string, RegExp]> = [
      [".js", /\.js$/],
      [".css", /\.css$/],
      [".woff2", /\.woff2$/],
      ["questions.json", /questions\.json$/],
      ["search.json", /search\.json$/],
    ];
    for (const [label, re] of assetClasses) {
      if (!urls.some((u) => re.test(u))) {
        report.fail(
          "precache-covers",
          `precache references no ${label} — that offline surface would be missing`,
        );
      }
    }
    if (urls.some((u) => /^\/?404(\.html)?\/?$/.test(u))) {
      report.fail(
        "precache-answers",
        "precache lists the 404 page, which the host answers with an error, so the worker would never install",
      );
    }
    const htmlByExtension = urls.some((u) => /\.html$/.test(u));
    const htmlByDirectoryIndex =
      /directoryIndex\s*:\s*"[^"]*\.html"/.test(swSource) &&
      urls.some((u) => u === "/" || !/\.[a-z0-9]+$/i.test(u));
    if (!htmlByExtension && !htmlByDirectoryIndex) {
      report.fail(
        "precache-covers",
        "precache references no HTML page (no .html url and no index.html directoryIndex over the route entries) — pages would be missing offline",
      );
    }
  }

  // ---- register-type-prompt, cleanup-outdated ----
  let configSource = "";
  try {
    configSource = readFileSync(ASTRO_CONFIG, "utf8");
  } catch {
    report.fail(
      "register-type-prompt",
      `cannot read ${ASTRO_CONFIG} (the lifecycle config is asserted from source)`,
    );
  }
  if (configSource) {
    if (!/registerType:\s*['"]prompt['"]/.test(configSource)) {
      report.fail(
        "register-type-prompt",
        "astro.config.mjs does not set registerType: 'prompt'",
      );
    }
    if (/registerType:\s*['"]autoUpdate['"]/.test(configSource)) {
      report.fail(
        "register-type-prompt",
        "astro.config.mjs sets registerType: 'autoUpdate' — a new deploy would reload a learner out of an in-progress timed exam",
      );
    }
    if (!/cleanupOutdatedCaches/.test(configSource)) {
      report.fail(
        "cleanup-outdated",
        "astro.config.mjs does not configure cleanupOutdatedCaches (stale precaches would not be evicted)",
      );
    }
  }
  // The built worker has to agree with the config: it waits for a SKIP_WAITING message and
  // does not claim open pages.
  if (swSource) {
    if (!/SKIP_WAITING/.test(swSource)) {
      report.fail(
        "register-type-prompt",
        "dist/sw.js carries no SKIP_WAITING message handshake (the prompt-mode client-triggered activation)",
      );
    }
    if (/clientsClaim/.test(swSource)) {
      report.fail(
        "register-type-prompt",
        "dist/sw.js calls clientsClaim — that is autoUpdate's install-time take-over, not prompt mode",
      );
    }
    if (!/cleanupOutdatedCaches/.test(swSource)) {
      report.fail(
        "cleanup-outdated",
        "dist/sw.js does not call cleanupOutdatedCaches (the configured eviction did not reach the emitted worker)",
      );
    }
    if (!/ignoreURLParametersMatching/.test(swSource) || /NavigationRoute/.test(swSource)) {
      report.fail(
        "links-with-a-query",
        "dist/sw.js would answer /catalog?q=... with the wrong page (the query must be ignored, and no fallback page may stand in for it)",
      );
    }
  }

  // ---- island-mounted ----
  let layoutSource = "";
  try {
    layoutSource = readFileSync(BASE_LAYOUT, "utf8");
  } catch {
    report.fail(
      "island-mounted",
      `cannot read ${BASE_LAYOUT} (the layout must mount the reload prompt)`,
    );
  }
  if (layoutSource) {
    const importRe =
      /import\s+ReloadPrompt\b[^;]*from\s+["']@\/components\/pwa\/ReloadPrompt(?:\.tsx)?["']/;
    if (!importRe.test(layoutSource)) {
      report.fail(
        "island-mounted",
        'BaseLayout.astro does not import ReloadPrompt from "@/components/pwa/ReloadPrompt"',
      );
    }
    if (!/<ReloadPrompt\b[^>]*\bclient:/.test(layoutSource)) {
      report.fail(
        "island-mounted",
        "BaseLayout.astro does not mount <ReloadPrompt ... client:...> (the prompt UX would never hydrate)",
      );
    }
  }

  // ---- manifest-linked ----
  // The integration does not add its tags to the head on this version of Astro, so the
  // layout does. Every page shares the layout, so one page is enough to look at.
  const indexHtml = readFileSync(DIST_INDEX, "utf8");
  const manifestLinkRe = /<link\b[^>]*\brel=["']manifest["'][^>]*>/i;
  if (!manifestLinkRe.test(indexHtml)) {
    report.fail(
      "manifest-linked",
      'dist/index.html has no <link rel="manifest"> — the app is not installable (the browser cannot discover the manifest)',
    );
  } else {
    const href = indexHtml
      .match(manifestLinkRe)?.[0]
      .match(/\bhref=["']([^"']+)["']/i)?.[1];
    if (href) {
      const rel = href.replace(/^\//, "");
      if (!existsSync(`${DIST_ROOT}/${rel}`)) {
        report.fail(
          "manifest-linked",
          `the linked manifest "${href}" does not resolve to a file under dist/`,
        );
      }
    }
  }
  if (!/<meta\b[^>]*\bname=["']theme-color["'][^>]*>/i.test(indexHtml)) {
    report.fail(
      "manifest-linked",
      "dist/index.html has no theme-color meta (the OS chrome would be unthemed)",
    );
  }

  console.log(
    `pwa check: manifest "${manifestName}", ${icons.length} icon(s), precache ${precacheCount} entries, registerType prompt, island mounted.`,
  );
  report.print();
  process.exit(report.hasFailures() ? 1 : 0);
}

main();
