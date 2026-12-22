import type { Domain } from "./types";

// Source: AWS Certified Cloud Practitioner (CLF-C02) Exam Guide.
// Domain weightings and exam format verified against AWS official docs, 2026-06-12.
export interface DomainMeta {
  id: Domain;
  name: string;
  weight: number; // percent of scored content
}

export const DOMAINS: DomainMeta[] = [
  {
    id: 1,
    name: "Cloud Concepts",
    weight: 24,
  },
  {
    id: 2,
    name: "Security and Compliance",
    weight: 30,
  },
  {
    id: 3,
    name: "Cloud Technology and Services",
    weight: 34,
  },
  {
    id: 4,
    name: "Billing, Pricing, and Support",
    weight: 12,
  },
];

export function domainName(id: Domain): string {
  const meta = DOMAINS.find((d) => d.id === id);
  return meta ? meta.name : `Domain ${id}`;
}

// The fewest questions each domain may have, in the exam's proportions (24, 30, 34, and 12
// percent of 720). The bank is above this. The floor is there so it cannot shrink
// unnoticed.
export const DOMAIN_QUESTION_FLOORS: Record<Domain, number> = {
  1: 173,
  2: 216,
  3: 245,
  4: 86,
};

export const EXAM = {
  code: "CLF-C02",
  questionCount: 65, // 50 scored + 15 unscored on the real exam
  scoredCount: 50,
  timeLimitSeconds: 90 * 60,
  // AWS reports a scaled score from 100 to 1000 and does not say how it is worked out, so
  // the site only ever shows raw percent.
  passingScaledScore: 700,
  priceUsd: 100,
  // AWS requires 14 calendar days between attempts after a failed exam.
  retakeWaitDays: 14,
  validityYears: 3,
} as const;
