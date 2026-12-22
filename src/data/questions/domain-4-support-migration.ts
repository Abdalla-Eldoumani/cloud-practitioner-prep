import type { Question } from "../../lib/types";

// Domain 4: Billing, Pricing, and Support. Support plans, support case
// severity, AWS Trusted Advisor, the AWS Health Dashboard, and the AWS
// resources and help the exam names. Migration and the Cloud Adoption Framework
// live in domain-1-migration-caf.ts.
// Original practice questions. Every fact verified against current AWS docs.
//
// Support-plan note: the exam guide names four plans since version 1.3 (October
// 29, 2026): Basic, Business Support+, Enterprise Support, and Unified
// Operations. Developer Support, Business Support, and Enterprise On-Ramp end on
// January 1, 2027. The questions teach the current four and the severity response
// times, with one question that maps the old names for people using older guides.
//
// Ids keep their historical d4-supportmig- and d3-integ- prefixes deliberately:
// an id is a stable key in a learner's saved progress, so it survives a move
// between files and stays put when a question is retagged to another domain.
export const domain4SupportMigration: Question[] = [
  {
    id: "d4-supportmig-01",
    domain: 4,
    type: "single",
    topic: "AWS Support plans",
    difficulty: "easy",
    stem: "Which AWS Support plan is included for every AWS account at no additional charge?",
    options: [
      { id: "a", text: "Business Support+" },
      { id: "b", text: "Unified Operations" },
      { id: "c", text: "Basic Support" },
      { id: "d", text: "Enterprise Support" },
    ],
    correct: ["c"],
    explanation:
      "Basic Support comes with every AWS account at no cost. It covers account and billing questions, service quota increase requests, a small set of AWS Trusted Advisor checks, and round-the-clock access to documentation and the AWS re:Post community. Business Support+, Enterprise Support, and Unified Operations are paid plans that add technical support cases and more.",
    reference: {
      label: "AWS Support Plans",
      url: "https://docs.aws.amazon.com/awssupport/latest/user/aws-support-plans.html",
    },
    lastVerified: "2026-12-22",
  },
  {
    id: "d4-supportmig-02",
    domain: 4,
    type: "single",
    topic: "AWS Support plans",
    difficulty: "easy",
    stem: "A startup on the Basic Support plan hits an error in its application running on AWS and wants to open a technical support case with an AWS engineer. What must it do first?",
    options: [
      { id: "a", text: "Nothing, because Basic Support covers technical cases." },
      { id: "b", text: "Move to a paid plan such as Business Support+." },
      { id: "c", text: "Buy a separate Trusted Advisor subscription." },
      { id: "d", text: "Open it as an account and billing case instead." },
    ],
    correct: ["b"],
    explanation:
      "With Basic Support you cannot create a technical support case. Account, billing, and service quota cases are open to all customers, but an account and billing case does not cover a technical fault, so the startup needs a paid plan such as Business Support+. Trusted Advisor is not sold separately.",
    reference: {
      label: "AWS Support case management",
      url: "https://docs.aws.amazon.com/awssupport/latest/user/case-management.html",
    },
    lastVerified: "2026-12-22",
  },
  {
    id: "d4-supportmig-03",
    domain: 4,
    type: "single",
    topic: "AWS Support plans",
    difficulty: "medium",
    stem: "If a company's booking site goes down, it wants an AWS engineer to respond in under 30 minutes. It wants to pay as little as possible for that. Which plan should it choose?",
    options: [
      { id: "a", text: "Basic Support" },
      { id: "b", text: "Enterprise Support" },
      { id: "c", text: "Business Support+" },
      { id: "d", text: "Unified Operations" },
    ],
    correct: ["c"],
    explanation:
      "Business Support+ aims for a first response in under 30 minutes when a business-critical system is down, at the lowest price of the paid plans. Enterprise Support answers in under 15 minutes and Unified Operations within 5, but both cost much more than this company needs to spend. Basic Support does not allow technical cases at all.",
    reference: {
      label: "Creating support cases and case management",
      url: "https://docs.aws.amazon.com/awssupport/latest/user/case-management.html",
    },
    lastVerified: "2026-12-22",
  },
  {
    id: "d4-supportmig-04",
    domain: 4,
    type: "single",
    topic: "AWS Support plans",
    difficulty: "medium",
    stem: "A payment company cannot be down for more than a few minutes. It wants AWS to watch its systems day and night and an incident engineer to respond within 5 minutes of a critical outage. Which plan fits?",
    options: [
      { id: "a", text: "Enterprise Support" },
      { id: "b", text: "Unified Operations" },
      { id: "c", text: "Business Support+" },
      { id: "d", text: "Basic Support" },
    ],
    correct: ["b"],
    explanation:
      "AWS Unified Operations is the plan for mission-critical workloads: it includes 24/7 workload monitoring and a response from an Incident Management Engineer within 5 minutes. Enterprise Support aims for under 15 minutes and Business Support+ for under 30, and neither includes the monitoring in its price. Basic Support covers billing questions, not outages.",
    reference: {
      label: "Compare AWS Support plans",
      url: "https://aws.amazon.com/premiumsupport/plans/",
    },
    lastVerified: "2026-12-22",
  },
  {
    id: "d4-supportmig-05",
    domain: 4,
    type: "single",
    topic: "AWS Support plans",
    difficulty: "medium",
    stem: "What does Enterprise Support give a customer that Business Support+ does not?",
    options: [
      { id: "a", text: "A Technical Account Manager assigned to the customer" },
      { id: "b", text: "The full set of AWS Trusted Advisor checks" },
      { id: "c", text: "Phone and chat access to engineers day and night" },
      { id: "d", text: "An unlimited number of technical support cases" },
    ],
    correct: ["a"],
    explanation:
      "A designated Technical Account Manager starts with Enterprise Support. The full set of Trusted Advisor checks, phone and chat access to engineers at any hour, and an unlimited number of technical support cases are already part of Business Support+.",
    reference: {
      label: "Features of AWS Support Plans",
      url: "https://docs.aws.amazon.com/awssupport/latest/user/aws-support-plans.html",
    },
    lastVerified: "2026-12-22",
  },
  {
    id: "d4-supportmig-06",
    domain: 4,
    type: "single",
    topic: "Support case severity",
    difficulty: "medium",
    stem: "A business-critical system is down at a company with Enterprise Support. How quickly does AWS aim to send its first response?",
    options: [
      { id: "a", text: "Within 15 minutes" },
      { id: "b", text: "Within 5 minutes" },
      { id: "c", text: "Within 30 minutes" },
      { id: "d", text: "Within 1 hour" },
    ],
    correct: ["a"],
    explanation:
      "On Enterprise Support, a business-critical system down case has a first-response target of under 15 minutes. Unified Operations aims to respond within 5 minutes and Business Support+ within 30 minutes. One hour is the target for the next severity down, production system down, on any paid plan.",
    reference: {
      label: "Choosing a support case severity level",
      url: "https://docs.aws.amazon.com/awssupport/latest/user/case-management.html",
    },
    lastVerified: "2026-12-22",
  },
  {
    id: "d4-supportmig-07",
    domain: 4,
    type: "single",
    topic: "Support case severity",
    difficulty: "hard",
    stem: "A customer reports that important functions of a production application are unavailable and the business is significantly impacted. They open a case at the production system down severity. What first-response time does AWS target for this severity?",
    options: [
      { id: "a", text: "24 hours" },
      { id: "b", text: "4 hours" },
      { id: "c", text: "1 hour" },
      { id: "d", text: "12 hours" },
    ],
    correct: ["c"],
    explanation:
      "Production system down is the urgent severity, and AWS targets a first response within 1 hour. General guidance targets 24 hours, system impaired targets 12 hours, and production system impaired targets 4 hours. The fastest tier, business-critical system down, is reserved for cases where the business is at risk.",
    reference: {
      label: "Understanding AWS Support response times",
      url: "https://docs.aws.amazon.com/awssupport/latest/user/case-management.html",
    },
    lastVerified: "2026-12-22",
  },
  {
    id: "d4-supportmig-08",
    domain: 4,
    type: "multi",
    topic: "Support case severity",
    difficulty: "hard",
    stem: "Match the intent: which TWO statements about AWS Support first-response time targets are correct? (Choose two.)",
    options: [
      { id: "a", text: "A general guidance case targets a first response within 24 hours." },
      { id: "b", text: "A production system impaired case targets a first response within 4 hours." },
      { id: "c", text: "A system impaired case targets a first response within 1 hour." },
      { id: "d", text: "A production system down case targets a first response within 12 hours." },
      { id: "e", text: "Every severity level is available on the Basic Support plan." },
    ],
    correct: ["a", "b"],
    explanation:
      "General guidance targets 24 hours and production system impaired targets 4 hours. System impaired targets 12 hours, not 1 hour, and production system down targets 1 hour, not 12 hours. Basic Support cannot open technical cases at all, so the severity levels are not all available to it.",
    reference: {
      label: "Choosing a support case severity level",
      url: "https://docs.aws.amazon.com/awssupport/latest/user/case-management.html",
    },
    lastVerified: "2026-12-22",
  },
  {
    id: "d4-supportmig-09",
    domain: 4,
    type: "single",
    topic: "AWS Health Dashboard",
    difficulty: "medium",
    stem: "An operations team wants its own dashboard to read AWS events that affect its account, through an API. The account is on Basic Support. What does the team need?",
    options: [
      { id: "a", text: "Business Support+ or higher, to use the AWS Health API" },
      { id: "b", text: "Nothing more, since the AWS Health API comes with Basic Support" },
      { id: "c", text: "An AWS Config rule for each service the account uses" },
      { id: "d", text: "A product from AWS Marketplace that publishes AWS events" },
    ],
    correct: ["a"],
    explanation:
      "The AWS Health API lets your own tools read the same events the AWS Health Dashboard shows, and it needs Business Support+ or a higher plan. The dashboard itself is free for everyone on Basic Support, but the API is not included. AWS Config rules check how resources are set up, and no product from AWS Marketplace is needed.",
    reference: {
      label: "What is AWS Health?",
      url: "https://docs.aws.amazon.com/health/latest/ug/what-is-aws-health.html",
    },
    lastVerified: "2026-12-22",
  },
  {
    id: "d4-supportmig-10",
    domain: 4,
    type: "single",
    topic: "AWS Trusted Advisor",
    difficulty: "easy",
    stem: "Which AWS service inspects an AWS environment and makes recommendations across categories such as cost optimization, performance, security, fault tolerance, service limits, and operational excellence?",
    options: [
      { id: "a", text: "AWS Trusted Advisor" },
      { id: "b", text: "AWS Config" },
      { id: "c", text: "Amazon CloudWatch" },
      { id: "d", text: "AWS CloudTrail" },
    ],
    correct: ["a"],
    explanation:
      "AWS Trusted Advisor inspects your account and provides recommendations across those six categories so you can follow AWS best practices. AWS Config records and evaluates resource configurations, CloudWatch collects metrics and logs for monitoring, and CloudTrail records API activity for auditing.",
    reference: {
      label: "AWS Trusted Advisor check reference",
      url: "https://docs.aws.amazon.com/awssupport/latest/user/trusted-advisor-check-reference.html",
    },
    lastVerified: "2026-07-29",
  },
  {
    id: "d4-supportmig-11",
    domain: 4,
    type: "multi",
    topic: "AWS Trusted Advisor",
    difficulty: "medium",
    stem: "Which TWO of the following are AWS Trusted Advisor check categories? (Choose two.)",
    options: [
      { id: "a", text: "Service limits" },
      { id: "b", text: "Fault tolerance" },
      { id: "c", text: "Carbon footprint" },
      { id: "d", text: "Data residency" },
      { id: "e", text: "Reliability" },
    ],
    correct: ["a", "b"],
    explanation:
      "Trusted Advisor checks fall into six categories: cost optimization, performance, security, fault tolerance, service limits, and operational excellence. Service limits and fault tolerance are two of them. Carbon footprint, data residency, and reliability are not among the six Trusted Advisor category names.",
    reference: {
      label: "AWS Trusted Advisor check reference",
      url: "https://docs.aws.amazon.com/awssupport/latest/user/trusted-advisor-check-reference.html",
    },
    lastVerified: "2026-10-03",
  },
  {
    id: "d4-supportmig-12",
    domain: 4,
    type: "single",
    topic: "AWS Trusted Advisor",
    difficulty: "medium",
    stem: "A company on Basic Support sees only a few AWS Trusted Advisor checks and wants all of them, in all six categories. What does it have to do?",
    options: [
      { id: "a", text: "Move to Business Support+ or a higher plan." },
      { id: "b", text: "Turn on AWS Config in each Region it uses." },
      { id: "c", text: "Subscribe to Trusted Advisor in AWS Marketplace." },
      { id: "d", text: "Ask for more checks in a billing support case." },
    ],
    correct: ["a"],
    explanation:
      "Basic Support includes the service limits checks and a small selection of security and fault tolerance checks. The full set needs Business Support+, Enterprise Support, or Unified Operations. AWS Config records how resources are configured, Trusted Advisor is not sold in AWS Marketplace, and a billing support case cannot change what the plan includes.",
    reference: {
      label: "AWS Trusted Advisor",
      url: "https://docs.aws.amazon.com/awssupport/latest/user/trusted-advisor.html",
    },
    lastVerified: "2026-12-22",
  },
  {
    id: "d4-supportmig-13",
    domain: 4,
    type: "single",
    topic: "AWS Trusted Advisor",
    difficulty: "medium",
    stem: "A team wants Trusted Advisor to warn them when usage of a resource is approaching an AWS service quota so they can request an increase before hitting the ceiling. Which Trusted Advisor category covers this?",
    options: [
      { id: "a", text: "Cost optimization" },
      { id: "b", text: "Service limits" },
      { id: "c", text: "Performance" },
      { id: "d", text: "Security" },
    ],
    correct: ["b"],
    explanation:
      "The Service limits category checks how close your usage is to AWS service quotas so you can act before reaching them. Cost optimization flags underused or idle resources, performance flags configurations that may slow workloads, and security flags exposure such as open ports or public snapshots.",
    reference: {
      label: "AWS Trusted Advisor check reference",
      url: "https://docs.aws.amazon.com/awssupport/latest/user/trusted-advisor-check-reference.html",
    },
    lastVerified: "2026-07-29",
  },
  {
    id: "d4-supportmig-14",
    domain: 4,
    type: "single",
    topic: "AWS re:Post",
    difficulty: "easy",
    stem: "An AWS user wants to ask a technical question and get crowd-sourced, expert-reviewed answers from a community of AWS customers, Partners, and employees, at no cost. Which AWS resource is designed for this?",
    options: [
      { id: "a", text: "AWS re:Post" },
      { id: "b", text: "AWS Marketplace" },
      { id: "c", text: "AWS Trusted Advisor" },
      { id: "d", text: "AWS Whitepapers and Guides" },
    ],
    correct: ["a"],
    explanation:
      "AWS re:Post is a community-driven question-and-answer service that replaced the original AWS Forums. It offers crowd-sourced, expert-reviewed answers and is integrated with AWS Support. Marketplace is a software catalog, Trusted Advisor gives account recommendations, and Whitepapers and Guides are AWS-authored technical content rather than a place to ask a question and get community answers.",
    reference: {
      label: "AWS re:Post",
      url: "https://aws.amazon.com/blogs/aws/aws-repost-a-reimagined-qa-experience-for-the-aws-community/",
    },
    lastVerified: "2026-07-29",
  },
  {
    id: "d4-supportmig-15",
    domain: 4,
    type: "single",
    topic: "AWS Marketplace",
    difficulty: "easy",
    stem: "A company wants to find, buy, and deploy third-party software, including SaaS products, and have the charges appear on its AWS bill. Which AWS offering provides this curated digital catalog?",
    options: [
      { id: "a", text: "AWS Marketplace" },
      { id: "b", text: "AWS re:Post" },
      { id: "c", text: "AWS Activate" },
      { id: "d", text: "AWS Artifact" },
    ],
    correct: ["a"],
    explanation:
      "AWS Marketplace is a curated digital catalog where customers find, buy, deploy, and manage third-party software and services, with charges consolidated on the AWS bill. re:Post is a community Q&A service, Activate is a program that offers credits to startups rather than a software catalog, and Artifact provides on-demand access to AWS compliance reports.",
    reference: {
      label: "AWS Marketplace",
      url: "https://aws.amazon.com/marketplace/",
    },
    lastVerified: "2026-07-29",
  },
  {
    id: "d4-supportmig-16",
    domain: 4,
    type: "single",
    topic: "AWS Partner Network",
    difficulty: "medium",
    stem: "A business wants to engage an outside firm that has proven AWS expertise to help design and build its cloud solution. Which AWS program is the global community of such partners?",
    options: [
      { id: "a", text: "AWS Partner Network" },
      { id: "b", text: "AWS Trusted Advisor" },
      { id: "c", text: "AWS Activate" },
      { id: "d", text: "AWS re:Post" },
    ],
    correct: ["a"],
    explanation:
      "The AWS Partner Network is the global community of organizations that use AWS to build solutions and services for customers, including software (technology) partners and consulting and services partners. Trusted Advisor and re:Post are not partner programs, and Activate is a program for startups rather than a partner community.",
    reference: {
      label: "AWS Partner Network",
      url: "https://aws.amazon.com/partners/",
    },
    lastVerified: "2026-07-29",
  },
  {
    id: "d4-supportmig-17",
    domain: 4,
    type: "single",
    topic: "AWS resources and help",
    difficulty: "easy",
    stem: "An architect wants free, AWS-authored technical guides, reference architecture diagrams, and decision guides to deepen their understanding of designing on AWS. Which resource collection provides these?",
    options: [
      { id: "a", text: "AWS Whitepapers and Guides" },
      { id: "b", text: "AWS Marketplace listings" },
      { id: "c", text: "AWS Trusted Advisor" },
      { id: "d", text: "AWS Health Dashboard" },
    ],
    correct: ["a"],
    explanation:
      "AWS Whitepapers and Guides are technical content authored by AWS and the AWS community, including whitepapers, technical guides, reference material, and reference architecture diagrams, available at no cost. Marketplace lists third-party software, Trusted Advisor checks your account against best practices rather than publishing guides, and the Health Dashboard reports on service events affecting your resources.",
    reference: {
      label: "AWS Whitepapers & Guides",
      url: "https://aws.amazon.com/whitepapers/",
    },
    lastVerified: "2026-07-29",
  },
  {
    id: "d4-supportmig-19",
    domain: 4,
    type: "multi",
    topic: "AWS resources and help",
    difficulty: "medium",
    stem: "Which TWO AWS resources are intended to help customers learn and get answers, rather than to purchase software or detect threats? (Choose two.)",
    options: [
      { id: "a", text: "AWS re:Post" },
      { id: "b", text: "AWS Whitepapers and Guides" },
      { id: "c", text: "AWS Marketplace" },
      { id: "d", text: "Amazon GuardDuty" },
      { id: "e", text: "AWS Shield" },
    ],
    correct: ["a", "b"],
    explanation:
      "AWS re:Post (community Q&A) and AWS Whitepapers and Guides (technical content) are learning and help resources. AWS Marketplace is for buying third-party software, while GuardDuty (threat detection) and Shield (DDoS protection) are security services, not knowledge resources.",
    reference: {
      label: "AWS re:Post",
      url: "https://aws.amazon.com/blogs/aws/aws-repost-a-reimagined-qa-experience-for-the-aws-community/",
    },
    lastVerified: "2026-07-29",
  },
  {
    id: "d4-supportmig-33",
    domain: 4,
    type: "multi",
    topic: "AWS Support plans",
    difficulty: "medium",
    stem: "Which TWO capabilities are available to all AWS customers, including those on the Basic Support plan? (Choose two.)",
    options: [
      { id: "a", text: "Opening account and billing support cases" },
      { id: "b", text: "Requesting a service quota (limit) increase" },
      { id: "c", text: "Opening technical support cases with an engineer" },
      { id: "d", text: "A designated Technical Account Manager" },
      { id: "e", text: "The full set of Trusted Advisor checks" },
    ],
    correct: ["a", "b"],
    explanation:
      "Account and billing cases and service quota increase requests are available to every AWS customer, including those on Basic Support. Technical support cases with an engineer and the full set of Trusted Advisor checks start with Business Support+, and a designated Technical Account Manager starts with Enterprise Support.",
    reference: {
      label: "AWS Support case management",
      url: "https://docs.aws.amazon.com/awssupport/latest/user/case-management.html",
    },
    lastVerified: "2026-12-22",
  },
  {
    id: "d3-integ-26",
    domain: 4,
    type: "single",
    topic: "AWS Health Dashboard",
    difficulty: "medium",
    stem: "A customer wants a personalized view of AWS events that affect their own resources and accounts, including scheduled changes and ongoing issues, with alerts and guidance. Which AWS service provides this?",
    options: [
      { id: "a", text: "AWS Health Dashboard" },
      { id: "b", text: "Amazon CloudWatch Logs" },
      { id: "c", text: "AWS CloudTrail" },
      { id: "d", text: "AWS Trusted Advisor" },
    ],
    correct: ["a"],
    explanation:
      "The AWS Health Dashboard, powered by AWS Health, gives ongoing visibility into the health of AWS services and your accounts, with personalized alerts and guidance about events and scheduled changes that affect your resources, and it requires no setup. CloudWatch Logs stores log data, CloudTrail records API activity, and Trusted Advisor recommends best-practice improvements rather than reporting AWS events that affect you.",
    reference: {
      label: "What is AWS Health?",
      url: "https://docs.aws.amazon.com/health/latest/ug/what-is-aws-health.html",
    },
    lastVerified: "2026-10-03",
    services: ["AWS Health"],
  },
  {
    id: "d3-integ-27",
    domain: 4,
    type: "single",
    topic: "AWS Health Dashboard",
    difficulty: "hard",
    stem: "An AWS service is reporting elevated error rates, and an operations engineer needs to know whether the disruption affects their specific account and resources, not just the general service status. Which view answers that?",
    options: [
      { id: "a", text: "The \"Your account health\" view of the AWS Health Dashboard" },
      { id: "b", text: "A CloudWatch dashboard of the application's request latency." },
      { id: "c", text: "The CloudTrail Event history of recent API calls." },
      { id: "d", text: "The \"Service health\" view of the AWS Health Dashboard." },
    ],
    correct: ["a"],
    explanation:
      "The \"Your account health\" view of the AWS Health Dashboard shows events specific to your account, so you can see whether an issue affects your own resources. The Service health view shows only public events that are not specific to any account, a CloudWatch latency dashboard shows performance but not AWS-side event impact, and CloudTrail shows API activity.",
    reference: {
      label: "AWS Health Dashboard: Service health and Your account health",
      url: "https://docs.aws.amazon.com/health/latest/ug/aws-health-dashboard-status.html",
    },
    lastVerified: "2026-10-03",
    services: ["AWS Health"],
  },
  {
    id: "d4-res-01",
    domain: 4,
    type: "single",
    topic: "AWS resources and help",
    difficulty: "easy",
    stem: "A company sees repeated break-in attempts on its website from an IP address that belongs to AWS. Who should it report this to?",
    options: [
      { id: "a", text: "AWS Professional Services" },
      { id: "b", text: "The AWS Trust and Safety team" },
      { id: "c", text: "AWS Support, as a technical case" },
      { id: "d", text: "The AWS Partner Network" },
    ],
    correct: ["b"],
    explanation:
      "The AWS Trust and Safety team handles reports of AWS resources being used for abuse, such as intrusion attempts and spam. AWS Professional Services is the consulting team, AWS Support helps customers with their own accounts and does not take abuse reports, and the AWS Partner Network is a community of companies that work with AWS.",
    reference: {
      label: "CLF-C02 Exam Guide, Domain 4",
      url: "https://docs.aws.amazon.com/aws-certification/latest/cloud-practitioner-02/cloud-practitioner-02-domain4.html",
    },
    lastVerified: "2026-12-22",
  },
  {
    id: "d4-res-02",
    domain: 4,
    type: "single",
    topic: "AWS resources and help",
    difficulty: "medium",
    stem: "A large insurer wants to pay AWS's own consultants to help plan and carry out a two-year migration. Which team does this work?",
    options: [
      { id: "a", text: "AWS Trust and Safety" },
      { id: "b", text: "AWS re:Post" },
      { id: "c", text: "AWS Professional Services" },
      { id: "d", text: "AWS Marketplace" },
    ],
    correct: ["c"],
    explanation:
      "AWS Professional Services is the AWS team of experts that customers hire for large projects such as migrations. AWS Trust and Safety handles reports of abuse, AWS re:Post is a community site for questions and answers, and AWS Marketplace is a catalog of third-party software.",
    reference: {
      label: "AWS Professional Services",
      url: "https://aws.amazon.com/professional-services/",
    },
    lastVerified: "2026-12-22",
  },
  {
    id: "d4-res-03",
    domain: 4,
    type: "single",
    topic: "AWS resources and help",
    difficulty: "medium",
    stem: "An architect wants detailed patterns, written by AWS experts, for modernizing an old application. Where is the best place to look?",
    options: [
      { id: "a", text: "AWS Prescriptive Guidance" },
      { id: "b", text: "AWS Health Dashboard" },
      { id: "c", text: "AWS Trusted Advisor" },
      { id: "d", text: "AWS Artifact" },
    ],
    correct: ["a"],
    explanation:
      "AWS Prescriptive Guidance is a library of strategies, guides, and patterns from AWS experts for cloud adoption and modernization projects. The AWS Health Dashboard shows events that affect your account, AWS Trusted Advisor checks your account against best practices, and AWS Artifact provides compliance reports.",
    reference: {
      label: "AWS Prescriptive Guidance",
      url: "https://aws.amazon.com/prescriptive-guidance/",
    },
    lastVerified: "2026-12-22",
  },
  {
    id: "d4-res-04",
    domain: 4,
    type: "single",
    topic: "AWS resources and help",
    difficulty: "easy",
    stem: "A developer keeps hitting a common S3 permission error and wants to read an answer written by AWS itself. Where should they look first?",
    options: [
      { id: "a", text: "AWS Marketplace" },
      { id: "b", text: "AWS Prescriptive Guidance" },
      { id: "c", text: "The AWS Health Dashboard" },
      { id: "d", text: "The AWS Knowledge Center" },
    ],
    correct: ["d"],
    explanation:
      "The AWS Knowledge Center holds AWS's own articles and videos on the questions customers ask most often, and it is now part of AWS re:Post. AWS Marketplace sells third-party software, AWS Prescriptive Guidance covers larger projects such as migrations, and the AWS Health Dashboard shows events affecting your account.",
    reference: {
      label: "CLF-C02 Exam Guide, Domain 4",
      url: "https://docs.aws.amazon.com/aws-certification/latest/cloud-practitioner-02/cloud-practitioner-02-domain4.html",
    },
    lastVerified: "2026-12-22",
  },
  {
    id: "d4-res-05",
    domain: 4,
    type: "single",
    topic: "AWS resources and help",
    difficulty: "medium",
    stem: "A new customer would like to talk through the design of its first workload with someone at AWS before building anything. Which role does this?",
    options: [
      { id: "a", text: "A member of the Trust and Safety team" },
      { id: "b", text: "An AWS solutions architect" },
      { id: "c", text: "An independent software vendor" },
      { id: "d", text: "An AWS Marketplace seller" },
    ],
    correct: ["b"],
    explanation:
      "AWS solutions architects are AWS employees who help customers design workloads on AWS. The Trust and Safety team investigates abuse, and an independent software vendor and an AWS Marketplace seller are outside companies that offer their own products.",
    reference: {
      label: "CLF-C02 Exam Guide, Domain 4",
      url: "https://docs.aws.amazon.com/aws-certification/latest/cloud-practitioner-02/cloud-practitioner-02-domain4.html",
    },
    lastVerified: "2026-12-22",
  },
  {
    id: "d4-res-06",
    domain: 4,
    type: "single",
    topic: "AWS resources and help",
    difficulty: "easy",
    stem: "Where in the AWS console do you open a support case and follow its progress?",
    options: [
      { id: "a", text: "AWS Support Center" },
      { id: "b", text: "AWS Health Dashboard" },
      { id: "c", text: "AWS Systems Manager" },
      { id: "d", text: "AWS Trusted Advisor" },
    ],
    correct: ["a"],
    explanation:
      "AWS Support Center is where you create support cases and see their status. The AWS Health Dashboard shows events that affect your resources, AWS Systems Manager operates servers, and AWS Trusted Advisor recommends changes to your account.",
    reference: {
      label: "Getting started with AWS Support",
      url: "https://docs.aws.amazon.com/awssupport/latest/user/getting-started.html",
    },
    lastVerified: "2026-12-22",
    services: ["AWS Support"],
  },
  {
    id: "d4-res-07",
    domain: 4,
    type: "multi",
    topic: "AWS Partner Network",
    difficulty: "medium",
    stem: "Which TWO are benefits of being an AWS Partner? (Choose two.)",
    options: [
      { id: "a", text: "AWS services at no charge" },
      { id: "b", text: "A say in how AWS sets its prices" },
      { id: "c", text: "Training and certification for its staff" },
      { id: "d", text: "Exemption from the shared responsibility model" },
      { id: "e", text: "Volume discounts" },
    ],
    correct: ["c", "e"],
    explanation:
      "Partners get benefits such as training and certification, partner events, and volume discounts. AWS services are not free of charge for partners, partners have no say in how AWS sets its prices, and the shared responsibility model applies to them as it does to everyone else.",
    reference: {
      label: "CLF-C02 Exam Guide, Domain 4",
      url: "https://docs.aws.amazon.com/aws-certification/latest/cloud-practitioner-02/cloud-practitioner-02-domain4.html",
    },
    lastVerified: "2026-12-22",
  },
  {
    id: "d4-res-08",
    domain: 4,
    type: "single",
    topic: "AWS Partner Network",
    difficulty: "medium",
    stem: "A company wants another firm to design and build its AWS environment. Which kind of AWS Partner does this work?",
    options: [
      { id: "a", text: "An independent software vendor" },
      { id: "b", text: "A Technical Account Manager" },
      { id: "c", text: "A system integrator" },
      { id: "d", text: "A Marketplace buyer" },
    ],
    correct: ["c"],
    explanation:
      "A system integrator plans and builds systems on AWS for its clients. An independent software vendor makes software products that run on AWS, a Technical Account Manager is an AWS employee who comes with the higher support plans, and a Marketplace buyer is simply a customer.",
    reference: {
      label: "AWS Partner Network",
      url: "https://aws.amazon.com/partners/",
    },
    lastVerified: "2026-12-22",
  },
  {
    id: "d4-res-09",
    domain: 4,
    type: "single",
    topic: "AWS Partner Network",
    difficulty: "easy",
    stem: "What does an independent software vendor (ISV) in the AWS Partner Network do?",
    options: [
      { id: "a", text: "Makes software products that work with AWS" },
      { id: "b", text: "Builds AWS environments for its clients" },
      { id: "c", text: "Answers technical support cases for AWS" },
      { id: "d", text: "Runs the test centers for certification exams" },
    ],
    correct: ["a"],
    explanation:
      "An ISV is a company that makes software which runs on AWS or works with it. Building environments for clients is what system integrators do, technical support cases are answered by AWS Support, and test centers are run by the exam delivery provider.",
    reference: {
      label: "CLF-C02 Exam Guide, Domain 4",
      url: "https://docs.aws.amazon.com/aws-certification/latest/cloud-practitioner-02/cloud-practitioner-02-domain4.html",
    },
    lastVerified: "2026-12-22",
  },
  {
    id: "d4-res-10",
    domain: 4,
    type: "multi",
    topic: "AWS Marketplace",
    difficulty: "medium",
    stem: "Besides buying software, which TWO things can a company do with AWS Marketplace? (Choose two.)",
    options: [
      { id: "a", text: "Open technical support cases" },
      { id: "b", text: "See purchase costs across its accounts" },
      { id: "c", text: "Download AWS audit reports" },
      { id: "d", text: "Control which products its staff may buy" },
      { id: "e", text: "Estimate the price of a design before building it" },
    ],
    correct: ["b", "d"],
    explanation:
      "AWS Marketplace shows purchase costs across an organization's accounts, and Private Marketplace controls which products its users may buy. Technical support cases are opened in AWS Support Center, audit reports come from AWS Artifact, and estimating a design is a job for the AWS Pricing Calculator.",
    reference: {
      label: "Private Marketplace",
      url: "https://docs.aws.amazon.com/marketplace/latest/buyerguide/private-marketplace-current.html",
    },
    lastVerified: "2026-12-22",
    services: ["Marketplace"],
  },
  {
    id: "d4-res-11",
    domain: 4,
    type: "multi",
    topic: "AWS Support plans",
    difficulty: "hard",
    stem: "Which TWO are included in AWS Unified Operations but not in Business Support+? (Choose two.)",
    options: [
      { id: "a", text: "The full set of Trusted Advisor checks" },
      { id: "b", text: "A designated Technical Account Manager" },
      { id: "c", text: "Phone, web, and chat access to engineers at any hour" },
      { id: "d", text: "An Incident Management Engineer within 5 minutes of a critical outage" },
      { id: "e", text: "Technical support cases opened by any authorized user" },
    ],
    correct: ["b", "d"],
    explanation:
      "Unified Operations adds a designated Technical Account Manager and a 5 minute response from an Incident Management Engineer when a business-critical system is down. Business Support+ already has the full set of Trusted Advisor checks, round-the-clock phone, web, and chat access to engineers, and technical cases opened by any authorized user.",
    reference: {
      label: "Compare AWS Support plans",
      url: "https://aws.amazon.com/premiumsupport/plans/",
    },
    lastVerified: "2026-12-22",
    services: ["AWS Support"],
  },
  {
    id: "d4-res-12",
    domain: 4,
    type: "single",
    topic: "AWS Support plans",
    difficulty: "easy",
    stem: "An older study guide describes a plan called AWS Developer Support. Which current plan do those customers move to?",
    options: [
      { id: "a", text: "Basic Support" },
      { id: "b", text: "Enterprise Support" },
      { id: "c", text: "Business Support+" },
      { id: "d", text: "Unified Operations" },
    ],
    correct: ["c"],
    explanation:
      "Developer Support and the old Business Support plan end on January 1, 2027, and their customers move to Business Support+. Basic Support is the free plan that every account has, Enterprise Support is where Enterprise On-Ramp customers are moved, and Unified Operations is the top plan.",
    reference: {
      label: "Developer, Business, and Enterprise On-Ramp end of support",
      url: "https://docs.aws.amazon.com/awssupport/latest/user/support-plans-eos.html",
    },
    lastVerified: "2026-12-22",
    services: ["AWS Support"],
  },
];
