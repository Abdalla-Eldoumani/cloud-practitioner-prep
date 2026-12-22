import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

// Lessons are MDX files under src/content/lessons, each tagged to one of the four
// exam domains.
const lessons = defineCollection({
  loader: glob({
    // Lesson files are lowercase kebab-case slugs. Anything starting with an
    // uppercase letter (a README, local notes) is not a lesson, so it is
    // excluded here rather than validated against the lesson schema.
    pattern: ["**/*.{md,mdx}", "!**/[A-Z]*"],
    base: "./src/content/lessons",
  }),
  schema: z.object({
    title: z.string().min(8).max(90),
    description: z.string().max(180),
    // Exam domain: 1 Cloud Concepts, 2 Security and Compliance,
    // 3 Cloud Technology and Services, 4 Billing, Pricing, and Support.
    domain: z.union([z.literal(1), z.literal(2), z.literal(3), z.literal(4)]),
    // Ordering within the domain syllabus.
    order: z.number().int().min(0),
    // AWS services named in the lesson, used for tags and the service index.
    services: z.array(z.string()).default([]),
    // Date the lesson body was last checked against current AWS documentation.
    updated: z.coerce.date(),
    draft: z.boolean().default(false),
  }),
});

export const collections = { lessons };
