import type { Question } from "../../lib/types";

export const domain4: Question[] = [
  {
    id: "d4-support-business-01",
    domain: 4,
    type: "single",
    topic: "AWS Support plans",
    stem: "A company needs AWS engineers it can reach by phone or chat at any hour, and it wants every AWS Trusted Advisor check. Which plan gives it both for the least money?",
    options: [
      { id: "a", text: "Basic Support" },
      { id: "b", text: "Unified Operations" },
      { id: "c", text: "Business Support+" },
      { id: "d", text: "Enterprise Support" },
    ],
    correct: ["c"],
    explanation:
      "Business Support+ is the cheapest plan with round-the-clock phone, web, and chat access to engineers and the full set of Trusted Advisor checks. Basic Support has neither. Enterprise Support and Unified Operations include both but cost far more, because they add things this company did not ask for, such as a designated Technical Account Manager.",
    reference: {
      label: "AWS Support Plans",
      url: "https://docs.aws.amazon.com/awssupport/latest/user/aws-support-plans.html",
    },
    lastVerified: "2026-12-22",
  },
];
