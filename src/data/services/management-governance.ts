import type { ServiceEntry } from "../../lib/types";

// These span three domains: audit and governance count as Domain 2, cost and advice as
// Domain 4, and the rest as Domain 3.
export const managementGovernance: ServiceEntry[] = [
  {
    id: "aws-auto-scaling",
    name: "AWS Auto Scaling",
    shortName: "Auto Scaling",
    domain: 3,
    category: "Management and Governance",
    purpose:
      "Adjusts the capacity of several kinds of AWS resources as demand changes, to keep performance steady at the lowest possible cost.",
    whenToUse:
      "Use it when demand rises and falls and you do not want to guess a fixed size.",
    reference: {
      label: "What is AWS Auto Scaling?",
      url: "https://aws.amazon.com/autoscaling/",
    },
    lastVerified: "2026-07-29",
    aliases: [
      "Auto Scaling",
      "automatic scaling",
      "scale capacity",
      "elasticity",
    ],
    relatedTerms: ["scaling", "elasticity", "capacity", "demand"],
  },
  {
    id: "aws-cloudformation",
    name: "AWS CloudFormation",
    shortName: "CloudFormation",
    domain: 3,
    category: "Management and Governance",
    purpose:
      "Creates AWS resources from a template, so your infrastructure is defined as code.",
    whenToUse:
      "Use it to build the same set of resources again and again, or to remove the whole set at once.",
    reference: {
      label: "What is AWS CloudFormation?",
      url: "https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/Welcome.html",
    },
    lastVerified: "2026-07-29",
    aliases: [
      "CloudFormation",
      "infrastructure as code",
      "IaC",
      "templates",
      "provisioning",
    ],
    relatedTerms: [
      "infrastructure as code",
      "template",
      "stack",
      "provisioning",
    ],
  },
  {
    id: "aws-cloudtrail",
    name: "AWS CloudTrail",
    shortName: "CloudTrail",
    domain: 2,
    category: "Management and Governance",
    purpose:
      "Records the actions taken in your account: who did what, and when.",
    whenToUse: "Use it for audits and security investigations.",
    reference: {
      label: "What is AWS CloudTrail?",
      url: "https://docs.aws.amazon.com/awscloudtrail/latest/userguide/cloudtrail-user-guide.html",
    },
    lastVerified: "2026-07-29",
    aliases: [
      "CloudTrail",
      "API audit log",
      "API call history",
      "activity history",
      "audit trail",
    ],
    relatedTerms: ["audit", "API calls", "governance", "activity history"],
    relatedServices: ["amazon-cloudwatch", "aws-config"],
  },
  {
    id: "amazon-cloudwatch",
    name: "Amazon CloudWatch",
    shortName: "CloudWatch",
    domain: 3,
    category: "Management and Governance",
    purpose:
      "Collects metrics, logs, and traces from your resources and applications, and sets alarms on them.",
    whenToUse:
      "Use it to watch how your systems perform and to be told when something is wrong.",
    reference: {
      label: "What is Amazon CloudWatch?",
      url: "https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/WhatIsCloudWatch.html",
    },
    lastVerified: "2026-07-29",
    aliases: [
      "CloudWatch",
      "monitoring",
      "metrics and logs",
      "alarms",
      "observability",
    ],
    relatedTerms: ["monitoring", "metrics", "logs", "alarms", "dashboards"],
    relatedServices: ["aws-cloudtrail", "aws-config"],
  },
  {
    id: "aws-compute-optimizer",
    name: "AWS Compute Optimizer",
    shortName: "Compute Optimizer",
    domain: 4,
    category: "Management and Governance",
    purpose:
      "Looks at how your resources are used and recommends better sizes.",
    whenToUse:
      "Use it to find out which instance type fits a workload, so that you do not pay for more than you need.",
    reference: {
      label: "What is AWS Compute Optimizer?",
      url: "https://docs.aws.amazon.com/compute-optimizer/latest/ug/what-is-compute-optimizer.html",
    },
    lastVerified: "2026-07-29",
    aliases: [
      "Compute Optimizer",
      "right-sizing",
      "rightsizing",
      "resource recommendations",
      "cost optimization",
    ],
    relatedTerms: ["right-sizing", "recommendations", "cost", "performance"],
  },
  {
    id: "aws-config",
    name: "AWS Config",
    shortName: "Config",
    domain: 2,
    category: "Management and Governance",
    purpose:
      "Records the settings of your resources over time and checks them against your rules.",
    whenToUse:
      "Use it to see what changed on a resource, or to check that resources comply.",
    reference: {
      label: "What is AWS Config?",
      url: "https://docs.aws.amazon.com/config/latest/developerguide/WhatIsConfig.html",
    },
    lastVerified: "2026-07-29",
    aliases: [
      "Config",
      "resource configuration history",
      "configuration compliance",
      "compliance",
      "configuration recorder",
    ],
    relatedTerms: [
      "configuration",
      "compliance",
      "change history",
      "resource inventory",
    ],
    relatedServices: ["aws-cloudtrail", "amazon-cloudwatch"],
  },
  {
    id: "aws-control-tower",
    name: "AWS Control Tower",
    shortName: "Control Tower",
    domain: 2,
    category: "Management and Governance",
    purpose:
      "Sets up and governs a secure environment of many AWS accounts, called a landing zone.",
    whenToUse:
      "Use it when you start with many accounts and want the rules in place from the first day.",
    reference: {
      label: "What is AWS Control Tower?",
      url: "https://docs.aws.amazon.com/controltower/latest/userguide/what-is-control-tower.html",
    },
    lastVerified: "2026-07-29",
    aliases: [
      "Control Tower",
      "landing zone",
      "account governance",
      "guardrails",
      "multi-account setup",
    ],
    relatedTerms: ["landing zone", "governance", "guardrails", "multi-account"],
    relatedServices: ["aws-organizations"],
  },
  {
    id: "aws-health-dashboard",
    name: "AWS Health Dashboard",
    shortName: "Health Dashboard",
    domain: 4,
    category: "Management and Governance",
    purpose:
      "Shows problems with AWS services, and events that may affect your own resources.",
    whenToUse:
      "Use it to find out whether AWS has a problem or plans a change that affects you.",
    reference: {
      label: "Getting started with your AWS Health Dashboard",
      url: "https://docs.aws.amazon.com/health/latest/ug/getting-started-health-dashboard.html",
    },
    lastVerified: "2026-07-29",
    aliases: [
      "Health Dashboard",
      "service health",
      "AWS Health",
      "status",
      "operational events",
    ],
    relatedTerms: ["service health", "status", "events", "notifications"],
  },
  {
    id: "aws-license-manager",
    name: "AWS License Manager",
    shortName: "License Manager",
    domain: 4,
    category: "Management and Governance",
    purpose:
      "Tracks software licenses on AWS and on premises, and enforces the rules of your agreements.",
    whenToUse:
      "Use it when you bring your own licenses and have to stay within what you paid for.",
    reference: {
      label: "What is AWS License Manager?",
      url: "https://docs.aws.amazon.com/license-manager/latest/userguide/license-manager.html",
    },
    lastVerified: "2026-07-29",
    aliases: [
      "License Manager",
      "software licenses",
      "license tracking",
      "license compliance",
    ],
    relatedTerms: ["licenses", "software", "compliance", "tracking"],
  },
  {
    id: "aws-management-console",
    name: "AWS Management Console",
    shortName: "Console",
    domain: 3,
    category: "Management and Governance",
    purpose: "The website where you manage your AWS account and its services.",
    whenToUse: "Use it to look around, try something out, or change one thing.",
    reference: {
      label: "AWS Management Console",
      url: "https://docs.aws.amazon.com/awsconsolehelpdocs/latest/gsg/what-is.html",
    },
    lastVerified: "2026-07-29",
    aliases: [
      "Management Console",
      "console",
      "web console",
      "browser interface",
    ],
    relatedTerms: ["console", "web interface", "browser", "access"],
  },
  {
    id: "aws-organizations",
    name: "AWS Organizations",
    shortName: "Organizations",
    domain: 2,
    category: "Management and Governance",
    purpose:
      "Manages many AWS accounts together, with policies for all of them and one bill.",
    whenToUse: "Use it when a company has more than one account.",
    reference: {
      label: "What is AWS Organizations?",
      url: "https://docs.aws.amazon.com/organizations/latest/userguide/orgs_introduction.html",
    },
    lastVerified: "2026-07-29",
    aliases: [
      "Organizations",
      "multi-account management",
      "consolidated billing",
      "organizational units",
      "service control policies",
    ],
    relatedTerms: [
      "multi-account",
      "consolidated billing",
      "policies",
      "governance",
    ],
    relatedServices: ["aws-control-tower"],
  },
  {
    id: "aws-service-catalog",
    name: "AWS Service Catalog",
    shortName: "Service Catalog",
    domain: 3,
    category: "Management and Governance",
    purpose:
      "A list of approved products that a company lets its people launch.",
    whenToUse:
      "Use it when teams should set things up themselves, but only from what the company has approved.",
    reference: {
      label: "What is Service Catalog?",
      url: "https://docs.aws.amazon.com/servicecatalog/latest/adminguide/introduction.html",
    },
    lastVerified: "2026-07-29",
    aliases: [
      "Service Catalog",
      "approved products",
      "self-service catalog",
      "standardized resources",
    ],
    relatedTerms: ["catalog", "approved products", "self-service", "governance"],
  },
  {
    id: "service-quotas",
    name: "Service Quotas",
    shortName: "Service Quotas",
    domain: 3,
    category: "Management and Governance",
    purpose:
      "Shows the limits on your AWS account and takes your requests to raise them.",
    whenToUse: "Use it when you are close to a limit and need a higher one.",
    reference: {
      label: "What is Service Quotas?",
      url: "https://docs.aws.amazon.com/servicequotas/latest/userguide/intro.html",
    },
    lastVerified: "2026-07-29",
    aliases: [
      "Service Quotas",
      "service limits",
      "quotas",
      "limit increase",
    ],
    relatedTerms: ["quotas", "limits", "service limits", "increase"],
  },
  {
    id: "aws-systems-manager",
    name: "AWS Systems Manager",
    shortName: "Systems Manager",
    domain: 3,
    category: "Management and Governance",
    purpose:
      "Manages many servers from one place, on AWS, on premises, and in other clouds.",
    whenToUse:
      "Use it to run commands, install patches, or store configuration for all of them.",
    reference: {
      label: "What is AWS Systems Manager?",
      url: "https://docs.aws.amazon.com/systems-manager/latest/userguide/what-is-systems-manager.html",
    },
    lastVerified: "2026-07-29",
    aliases: [
      "Systems Manager",
      "SSM",
      "operations management",
      "patch management",
      "automation",
    ],
    relatedTerms: ["operations", "automation", "patching", "management"],
  },
  {
    id: "aws-trusted-advisor",
    name: "AWS Trusted Advisor",
    shortName: "Trusted Advisor",
    domain: 4,
    category: "Management and Governance",
    purpose:
      "Checks your account and recommends changes for cost, performance, security, fault tolerance, service limits, and operational excellence.",
    whenToUse:
      "Use it for a quick list of things to fix. The full set of checks needs Business Support+, Enterprise Support, or Unified Operations. With Basic Support you see some of them, and you refresh the security checks by hand.",
    reference: {
      label: "AWS Trusted Advisor",
      url: "https://docs.aws.amazon.com/awssupport/latest/user/trusted-advisor.html",
    },
    lastVerified: "2026-07-29",
    aliases: [
      "Trusted Advisor",
      "best-practice checks",
      "recommendations",
      "cost and security checks",
    ],
    relatedTerms: [
      "best practices",
      "recommendations",
      "checks",
      "optimization",
    ],
    relatedServices: ["aws-well-architected-tool"],
  },
  {
    id: "aws-well-architected-tool",
    name: "AWS Well-Architected Tool",
    shortName: "Well-Architected Tool",
    domain: 1,
    category: "Management and Governance",
    purpose:
      "Takes you through a review of a workload against the AWS Well-Architected Framework.",
    whenToUse:
      "Use it to find the risks in a design and get a plan to improve it.",
    reference: {
      label: "What is AWS Well-Architected Tool?",
      url: "https://docs.aws.amazon.com/wellarchitected/latest/userguide/tool.html",
    },
    lastVerified: "2026-10-03",
    aliases: [
      "Well-Architected Tool",
      "architecture review",
      "Well-Architected Framework",
      "workload review",
    ],
    relatedTerms: [
      "architecture review",
      "best practices",
      "workload",
      "framework",
    ],
    relatedServices: ["aws-trusted-advisor"],
  },
];
