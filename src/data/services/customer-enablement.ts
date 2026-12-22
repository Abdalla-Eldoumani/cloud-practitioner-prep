import type { ServiceEntry } from "../../lib/types";

// Says what the retired plans became, because older practice material still uses their
// names.
export const customerEnablement: ServiceEntry[] = [
  {
    id: "aws-support",
    name: "AWS Support",
    shortName: "Support",
    domain: 4,
    category: "Customer Enablement",
    purpose:
      "A range of support plans that give you access to tools, guidance, and technical help from AWS, with the level of help scaling up across the plan tiers.",
    whenToUse:
      "Reach for it when you need official help with your AWS account, from billing questions on the basic plan to faster response times and technical guidance on the higher plans. The plans are Basic, Business Support+, Enterprise Support, and Unified Operations. Developer Support, Business Support, and Enterprise On-Ramp end on January 1, 2027.",
    reference: {
      label: "AWS Support",
      url: "https://docs.aws.amazon.com/awssupport/latest/user/getting-started.html",
    },
    lastVerified: "2026-12-22",
    aliases: [
      "Support",
      "support plans",
      "technical support",
      "support tiers",
    ],
    relatedTerms: ["support", "plans", "technical help", "guidance"],
  },
];
