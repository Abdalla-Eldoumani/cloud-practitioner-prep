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
      "AWS's own help with your account, in four plans: Basic, Business Support+, Enterprise Support, and Unified Operations. A higher plan answers faster and includes more.",
    whenToUse:
      "Basic is enough for billing questions. For a technical problem you need a paid plan. Developer Support, Business Support, and Enterprise On-Ramp end on January 1, 2027.",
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
