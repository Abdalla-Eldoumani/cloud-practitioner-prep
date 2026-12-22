import type { ServiceEntry } from "../../lib/types";

export const cloudFinancialManagement: ServiceEntry[] = [
  {
    id: "aws-budgets",
    name: "AWS Budgets",
    shortName: "Budgets",
    domain: 4,
    category: "Cloud Financial Management",
    purpose:
      "Lets you set budgets for cost and usage, and alerts you when you go over one or are forecast to.",
    whenToUse: "Use it to hear about a growing bill before the month is over.",
    reference: {
      label: "Managing your costs with AWS Budgets",
      url: "https://docs.aws.amazon.com/cost-management/latest/userguide/budgets-managing-costs.html",
    },
    lastVerified: "2026-07-29",
    aliases: [
      "Budgets",
      "cost alerts",
      "budget alerts",
      "spending limits",
    ],
    relatedTerms: ["budget", "cost alerts", "thresholds", "notifications"],
  },
  {
    id: "aws-cost-and-usage-report",
    name: "AWS Cost and Usage Reports",
    shortName: "CUR",
    domain: 4,
    category: "Cloud Financial Management",
    purpose: "The most detailed cost and usage data AWS has, line by line.",
    whenToUse:
      "Use it when a summary is not enough and you want to analyze the full billing data in your own tools.",
    reference: {
      label: "What are AWS Cost and Usage Reports?",
      url: "https://docs.aws.amazon.com/cur/latest/userguide/what-is-cur.html",
    },
    lastVerified: "2026-07-29",
    aliases: [
      "CUR",
      "Cost and Usage Report",
      "detailed billing data",
      "itemized billing",
    ],
    relatedTerms: ["billing data", "usage", "detailed", "line items"],
  },
  {
    id: "aws-cost-explorer",
    name: "AWS Cost Explorer",
    shortName: "Cost Explorer",
    domain: 4,
    category: "Cloud Financial Management",
    purpose:
      "Shows your costs and usage over time in charts, and forecasts what comes next.",
    whenToUse:
      "Use it to find out where the money went and where it is heading.",
    reference: {
      label: "Analyzing your costs and usage with AWS Cost Explorer",
      url: "https://docs.aws.amazon.com/cost-management/latest/userguide/ce-what-is.html",
    },
    lastVerified: "2026-07-29",
    aliases: [
      "Cost Explorer",
      "cost analysis",
      "cost visualization",
      "spending trends",
    ],
    relatedTerms: ["cost analysis", "trends", "forecasting", "visualization"],
  },
  {
    id: "aws-marketplace",
    name: "AWS Marketplace",
    shortName: "Marketplace",
    domain: 4,
    category: "Cloud Financial Management",
    purpose: "A catalog of third-party software and services that run on AWS.",
    whenToUse:
      "Use it to buy software from other companies and pay for it on your AWS bill.",
    reference: {
      label: "What is AWS Marketplace?",
      url: "https://docs.aws.amazon.com/marketplace/latest/buyerguide/what-is-marketplace.html",
    },
    lastVerified: "2026-07-29",
    aliases: [
      "Marketplace",
      "third-party software",
      "software catalog",
      "procurement",
    ],
    relatedTerms: ["software", "third-party", "catalog", "procurement"],
  },
];
