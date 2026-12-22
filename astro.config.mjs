// @ts-check
import { defineConfig } from "astro/config";
import react from "@astrojs/react";
import mdx from "@astrojs/mdx";
import sitemap from "@astrojs/sitemap";
import AstroPWA from "@vite-pwa/astro";
import tailwindcss from "@tailwindcss/vite";

// Set this to the deployed origin before launch. Sitemap and canonical URLs read from it.
const SITE = process.env.SITE_URL ?? "https://cloud-practitioner-prep.vercel.app";

// https://astro.build/config
export default defineConfig({
  site: SITE,
  // Static output: the whole site is prerendered. Quiz state lives in the browser,
  // so no server runtime is needed and the site hosts anywhere static.
  output: "static",
  // Astro 7 defaults to JSX whitespace rules, which drop the space between
  // adjacent inline elements. Keep HTML-aware compression so prose renders as
  // written.
  compressHTML: true,
  integrations: [
    react(),
    mdx(),
    sitemap({
      // The app links, the canonical tags, and the service worker precache all
      // use slashless page URLs; the sitemap publishes the same form so search
      // engines send visitors to the exact paths the app serves offline.
      serialize(item) {
        const url = new URL(item.url);
        if (url.pathname.length > 1) {
          item.url = item.url.replace(/\/+$/, "");
        }
        return item;
      },
    }),
    AstroPWA({
      // prompt, not autoUpdate: a new version never reloads a learner out of an
      // in-progress timed exam. The reload offer is surfaced; the user decides.
      registerType: "prompt",
      manifest: {
        name: "Cloud Practitioner Prep",
        short_name: "CCP Prep",
        description:
          "The AWS Certified Cloud Practitioner exam in a week of short runs, with original practice questions and full timed mock exams.",
        start_url: "/",
        scope: "/",
        display: "standalone",
        // A manifest holds one static color: the blue of the first day.
        theme_color: "#abdefd",
        background_color: "#ffffff",
      },
      // Wires pwa-assets.config.ts: the icon set is generated from favicon.svg.
      pwaAssets: { config: true },
      workbox: {
        // The whole static build is precached, including the question bank and
        // the search index (the two .json files), so everything works offline.
        // Source maps and the sitemap are deliberately left out.
        globPatterns: ["**/*.{html,js,css,svg,woff2,json}"],
        // Save each page under the address the links use. (Supplying a transform
        // replaces the integration's own, which did this.) The 404 page stays off
        // the list: the host sends it with an error status, and a single error
        // keeps the worker from ever installing.
        manifestTransforms: [
          (entries) => ({
            manifest: entries
              .filter((e) => e.url !== "404.html")
              .map((e) => ({ ...e, url: e.url.replace(/(^|\/)index\.html$/, "") || "/" })),
          }),
        ],
        // No page here changes with its query string, so /catalog?q=... is
        // served from the same cached copy as /catalog.
        ignoreURLParametersMatching: [/./],
        // Every page is cached, so an address that is not in the cache is either
        // wrong or newer than this visit. Both are the server's to answer: a
        // fallback page would show home in place of the 404 or the new page.
        navigateFallback: null,
        // A new deploy revisions the precache; this evicts the prior one so a
        // returning user is never served a stale build.
        cleanupOutdatedCaches: true,
      },
      // Dev runs without the service worker; build + preview exercises the real
      // one. Keeps the SW from caching stale assets during development.
      devOptions: { enabled: false },
    }),
  ],
  vite: {
    // Tailwind v4 is wired through its official Vite plugin. The deprecated
    // @astrojs/tailwind integration is intentionally not used.
    plugins: [tailwindcss()],
  },
  markdown: {
    shikiConfig: {
      themes: { light: "github-light", dark: "github-dark" },
      wrap: true,
    },
  },
});
