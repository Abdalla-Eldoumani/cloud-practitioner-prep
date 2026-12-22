// @ts-check
import { defineConfig } from "astro/config";
import react from "@astrojs/react";
import mdx from "@astrojs/mdx";
import sitemap from "@astrojs/sitemap";
import AstroPWA from "@vite-pwa/astro";
import tailwindcss from "@tailwindcss/vite";

// The sitemap and the canonical addresses start with this.
const SITE = process.env.SITE_URL ?? "https://cloud-practitioner-prep.vercel.app";

export default defineConfig({
  site: SITE,
  // Progress lives in the browser, so there is nothing for a server to do.
  output: "static",
  // The default in Astro 7 drops the space between a word and a link on the next line.
  compressHTML: true,
  integrations: [
    react(),
    mdx(),
    sitemap({
      // Without a slash at the end, like every link here and every page of the offline copy.
      serialize(item) {
        const url = new URL(item.url);
        if (url.pathname.length > 1) {
          item.url = item.url.replace(/\/+$/, "");
        }
        return item;
      },
    }),
    AstroPWA({
      // Never autoUpdate: it reloads the page when a new version arrives, even in the middle of a
      // timed exam.
      registerType: "prompt",
      manifest: {
        name: "Cloud Practitioner Prep",
        short_name: "CCP Prep",
        description:
          "The AWS Certified Cloud Practitioner exam in a week of short runs, with original practice questions and full timed mock exams.",
        start_url: "/",
        scope: "/",
        display: "standalone",
        // A manifest has room for one color: the blue of the first day.
        theme_color: "#abdefd",
        background_color: "#ffffff",
      },
      // Drawn from favicon.svg, as set in pwa-assets.config.ts.
      pwaAssets: { config: true },
      workbox: {
        // Everything the site needs to work offline. The .json files are the questions and the
        // search index.
        globPatterns: ["**/*.{html,js,css,svg,woff2,json}"],
        // Save each page under the address the links use, which the integration would do itself
        // if there were no transform here. The 404 page is left out: the host sends it with an
        // error status, and one error keeps the worker from ever installing.
        manifestTransforms: [
          (entries) => ({
            manifest: entries
              .filter((e) => e.url !== "404.html")
              .map((e) => ({ ...e, url: e.url.replace(/(^|\/)index\.html$/, "") || "/" })),
          }),
        ],
        // /catalog?q=... is the same page as /catalog.
        ignoreURLParametersMatching: [/./],
        // Every page is saved, so an address that is not here is either wrong or newer than this
        // visit. Both are for the server to answer.
        navigateFallback: null,
        cleanupOutdatedCaches: true,
      },
      // Off in development, where it would keep serving old files.
      devOptions: { enabled: false },
    }),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
  markdown: {
    shikiConfig: {
      themes: { light: "github-light", dark: "github-dark" },
      wrap: true,
    },
  },
});
