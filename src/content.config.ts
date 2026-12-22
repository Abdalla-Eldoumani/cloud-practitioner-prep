import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const lessons = defineCollection({
  loader: glob({
    // A file that starts with a capital is a README or notes, not a lesson.
    pattern: ["**/*.{md,mdx}", "!**/[A-Z]*"],
    base: "./src/content/lessons",
  }),
  schema: z.object({
    title: z.string().min(8).max(90),
    description: z.string().max(180),
    domain: z.union([z.literal(1), z.literal(2), z.literal(3), z.literal(4)]),
    // Within its domain.
    order: z.number().int().min(0),
    services: z.array(z.string()).default([]),
    // When the lesson was last checked against the AWS documentation.
    updated: z.coerce.date(),
    draft: z.boolean().default(false),
  }),
});

export const collections = { lessons };
