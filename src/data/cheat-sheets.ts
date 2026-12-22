import type { Domain } from "../lib/types";

// One sheet per exam domain. Every line is taken from the lessons listed on it, so
// a fact is corrected in the lesson first and here second.

interface Fact {
  term: string;
  detail: string;
}

interface CheatSheet {
  lessonSlugs: string[]; // the lessons these facts come from
  sections: { heading: string; facts: Fact[] }[];
  comparisons: { title: string; detail: string }[];
}

export const CHEAT_SHEETS: Record<Domain, CheatSheet> = {
  // ---- Domain 1: Cloud Concepts (24%) ----
  1: {
    lessonSlugs: [
      "what-is-cloud-computing",
      "six-benefits-of-the-cloud",
      "well-architected-framework",
      "global-infrastructure-and-resilience",
      "migration-and-the-caf",
    ],
    sections: [
      {
        heading: "What cloud computing is",
        facts: [
          {
            term: "Definition",
            detail:
              "On-demand delivery of IT resources over the internet with pay-as-you-go pricing.",
          },
          {
            term: "Client-server model",
            detail:
              "A client sends a request; a server checks the caller is allowed, then returns a response. Almost everything in AWS follows it.",
          },
          {
            term: "CapEx to OpEx",
            detail:
              "Buying servers is a large upfront capital expense; paying for cloud usage is a variable operating expense that tracks demand.",
          },
        ],
      },
      {
        heading: "Six benefits of the cloud",
        facts: [
          {
            term: "Trade fixed expense for variable",
            detail: "Pay only when you consume resources, and only for how much.",
          },
          {
            term: "Massive economies of scale",
            detail:
              "Aggregated demand lowers AWS's cost, passed through as lower pay-as-you-go prices.",
          },
          {
            term: "Stop guessing capacity",
            detail:
              "Request what you need and scale up or down within minutes instead of sizing ahead.",
          },
          {
            term: "Increase speed and agility",
            detail:
              "New resources are minutes away, so experimenting is cheap and teams ship faster.",
          },
          {
            term: "Stop running data centers",
            detail:
              "Hand racking, powering, cooling, and hardware repair to AWS and focus on the product.",
          },
          {
            term: "Go global in minutes",
            detail:
              "Deploy across worldwide locations with a few clicks to serve users near them at low latency.",
          },
        ],
      },
      {
        heading: "Cloud economics",
        facts: [
          {
            term: "On-premises costs",
            detail:
              "Building, power, cooling, spare capacity, hardware replacement, and staff. Mostly fixed: you pay whether or not anyone uses the system.",
          },
          {
            term: "BYOL vs license included",
            detail:
              "Bring Your Own License reuses licenses you already own. License included means the AWS price covers the license as you use it.",
          },
          {
            term: "Rightsizing",
            detail:
              "Matching resource size to what the workload really uses. AWS Compute Optimizer recommends sizes and points out idle resources.",
          },
        ],
      },
      {
        heading: "Well-Architected Framework: the six pillars",
        facts: [
          {
            term: "Operational Excellence",
            detail: "Running and monitoring systems and improving processes over time.",
          },
          {
            term: "Security",
            detail: "Protecting data, systems, and assets using cloud technologies.",
          },
          {
            term: "Reliability",
            detail: "Performing correctly and consistently and recovering from failures.",
          },
          {
            term: "Performance Efficiency",
            detail: "Using cloud resources efficiently to meet performance needs.",
          },
          {
            term: "Cost Optimization",
            detail: "Delivering business value at the lowest price point.",
          },
          {
            term: "Sustainability",
            detail:
              "Reducing the environmental impact of running workloads (the one people forget).",
          },
        ],
      },
      {
        heading: "Global infrastructure",
        facts: [
          {
            term: "Region",
            detail:
              "A physical location clustering data centers; each has a minimum of three isolated Availability Zones. You choose the Region; data stays there unless you move it.",
          },
          {
            term: "Availability Zone (AZ)",
            detail:
              "One or more discrete data centers with redundant power and networking, physically separated yet linked by low-latency connections. Spreading across AZs gives high availability.",
          },
          {
            term: "Edge location",
            detail:
              "A separate, much larger set of sites that Amazon CloudFront uses to cache content close to users for lower latency.",
          },
          {
            term: "Choosing a Region",
            detail:
              "Weigh latency/proximity, compliance and data residency, service availability, and pricing.",
          },
        ],
      },
      {
        heading: "Migration and the Cloud Adoption Framework",
        facts: [
          {
            term: "AWS CAF, six perspectives",
            detail:
              "Business, People, Governance, Platform, Security, Operations.",
          },
          {
            term: "AWS CAF, business outcomes",
            detail:
              "Reduced business risk, improved ESG performance, increased revenue, increased operational efficiency.",
          },
          {
            term: "7 Rs",
            detail:
              "Retire, Retain, Rehost (lift and shift), Relocate (move the platform as it is), Repurchase (often to SaaS), Replatform (lift and reshape), Refactor (re-architect).",
          },
          {
            term: "Tools to plan a move",
            detail:
              "Migration Evaluator builds the business case; Application Discovery Service finds out what you run today; Migration Hub tracks each application.",
          },
          {
            term: "Tools to make the move",
            detail:
              "Application Migration Service rehosts servers; DMS moves databases while they stay in use; SCT converts the schema when the engine changes.",
          },
        ],
      },
    ],
    comparisons: [
      {
        title: "Region vs Availability Zone",
        detail:
          "A Region is a geographic area; an AZ is one or more isolated data centers inside it. High availability comes from spreading a workload across several AZs.",
      },
      {
        title: "Reliability vs Performance Efficiency",
        detail:
          "Reliability asks whether the workload keeps doing its job when something fails; Performance Efficiency asks whether it uses resources well.",
      },
      {
        title: "DMS vs SCT",
        detail:
          "Same database engine on both sides: DMS alone. Different engines: SCT converts the schema and DMS moves the data.",
      },
      {
        title: "Rehost vs Replatform vs Refactor",
        detail:
          "Rehost changes nothing, Replatform makes a small improvement on the way, Refactor redesigns the application.",
      },
    ],
  },

  // ---- Domain 2: Security and Compliance (30%) ----
  2: {
    lessonSlugs: [
      "shared-responsibility-model",
      "iam-fundamentals",
      "data-protection-kms-acm",
      "network-and-app-protection",
      "detect-investigate-respond",
      "governance-and-compliance",
    ],
    sections: [
      {
        heading: "Shared Responsibility Model",
        facts: [
          {
            term: "AWS: security OF the cloud",
            detail:
              "The infrastructure running every service: data centers, hardware, the host and hypervisor, global infrastructure, and managed-service software.",
          },
          {
            term: "Customer: security IN the cloud",
            detail:
              "Your data, identity and access, the guest OS on servers you run, network and firewall configuration, and application security.",
          },
          {
            term: "The line moves with the service",
            detail:
              "On EC2 you patch the OS and firewall; on S3, Lambda, and managed RDS, AWS patches the host and engine. The simple test: who can change the setting.",
          },
        ],
      },
      {
        heading: "IAM",
        facts: [
          {
            term: "Root user",
            detail:
              "Complete access to the account. Secure it, enable MFA, and stop using it for daily work; treat it as break-glass.",
          },
          {
            term: "User / group / role",
            detail:
              "A user is a permanent identity with long-term credentials; a group attaches one policy to many users; a role is assumed for temporary credentials and is how services act on your behalf.",
          },
          {
            term: "Policies",
            detail:
              "JSON documents stating allowed or denied actions on resources, attached to a user, group, or role.",
          },
          {
            term: "Least privilege",
            detail: "Grant only the permissions a task requires, and nothing more.",
          },
          {
            term: "MFA + temporary credentials",
            detail:
              "Require a second proof at sign-in; prefer short-lived credentials from roles (issued by AWS STS) over long-lived access keys.",
          },
          {
            term: "IAM Identity Center",
            detail:
              "Centralizes workforce access across accounts and apps; the current name for the former AWS SSO.",
          },
          {
            term: "Cognito / Directory Service",
            detail:
              "Cognito signs in the users of your own web and mobile apps. Directory Service runs managed Microsoft Active Directory.",
          },
        ],
      },
      {
        heading: "Data protection",
        facts: [
          {
            term: "At rest vs in transit",
            detail:
              "At rest is data in storage; in transit is data moving across a network. Encryption protects both.",
          },
          {
            term: "AWS KMS",
            detail:
              "Creates and controls encryption keys, protected in hardware security modules. AWS managed keys are convenient and free to hold; customer managed keys give full control of policy and rotation for a monthly cost. Uses envelope encryption so the key stays in the service.",
          },
          {
            term: "AWS Certificate Manager (ACM)",
            detail:
              "Creates, stores, and auto-renews TLS certificates for services that terminate TLS, such as load balancers and CloudFront.",
          },
          {
            term: "AWS Secrets Manager",
            detail:
              "Stores credentials out of your code and rotates them on a schedule; uses KMS underneath.",
          },
          {
            term: "AWS CloudHSM",
            detail:
              "Your own single-tenant hardware security module, for when a rule says you must control the hardware that holds the keys.",
          },
        ],
      },
      {
        heading: "Network and application protection",
        facts: [
          {
            term: "Security group",
            detail:
              "Stateful firewall at the instance level, allow rules only; return traffic is automatic.",
          },
          {
            term: "Network ACL",
            detail:
              "Stateless firewall at the subnet level, allow and deny rules evaluated in number order; return traffic needs its own rule.",
          },
          {
            term: "AWS WAF",
            detail:
              "Web application firewall at layer 7; allows, blocks, or counts HTTP(S) requests and guards against SQL injection and cross-site scripting. Attaches to CloudFront, ALB, and API Gateway.",
          },
          {
            term: "AWS Shield",
            detail:
              "DDoS protection. Standard is automatic and free; Advanced is a paid subscription with expanded, application-layer coverage and a response team.",
          },
          {
            term: "AWS Firewall Manager",
            detail:
              "Applies WAF, Shield, and security group rules across many accounts from one place.",
          },
        ],
      },
      {
        heading: "Detect, investigate, respond",
        facts: [
          {
            term: "CloudTrail",
            detail: "Records API actions: who did what and when, for audit and governance.",
          },
          {
            term: "AWS Config",
            detail:
              "Tracks resource configuration and changes over time and evaluates compliance with rules.",
          },
          {
            term: "Amazon GuardDuty",
            detail:
              "Threat detection; continuously monitors for malicious or unauthorized activity and produces findings.",
          },
          {
            term: "Amazon Inspector",
            detail:
              "Scans workloads for software vulnerabilities and unintended network exposure.",
          },
          {
            term: "Amazon Macie",
            detail: "Discovers sensitive data such as PII in Amazon S3.",
          },
          {
            term: "AWS Security Hub",
            detail:
              "Aggregates and prioritizes findings from GuardDuty, Inspector, Macie, and partners into one view.",
          },
          {
            term: "Amazon Detective",
            detail:
              "Investigates a finding to its root cause using log analysis and graph visualizations.",
          },
        ],
      },
      {
        heading: "Governance and compliance",
        facts: [
          {
            term: "AWS Artifact",
            detail:
              "Free downloads of AWS's own audit reports (SOC, PCI, ISO), and where you accept agreements such as the BAA.",
          },
          {
            term: "AWS Organizations and SCPs",
            detail:
              "Groups accounts into units. A service control policy sets the most an account can do; it never grants permission.",
          },
          {
            term: "AWS Control Tower",
            detail:
              "Sets up a new multi-account environment with rules already switched on.",
          },
          {
            term: "Service Catalog / RAM / License Manager",
            detail:
              "Approved setups people can launch themselves; sharing one resource with other accounts; tracking software licenses.",
          },
          {
            term: "Where to read about security",
            detail:
              "AWS Security Center, AWS Security Blog, and AWS Knowledge Center.",
          },
        ],
      },
    ],
    comparisons: [
      {
        title: "Security group vs network ACL",
        detail:
          "Stateful, instance level, allow-only vs stateless, subnet level, allow and deny in number order. If a question hinges on return traffic or a deny rule, it tests this.",
      },
      {
        title: "KMS vs Secrets Manager",
        detail:
          "KMS manages cryptographic keys; Secrets Manager stores and rotates application credentials. They work together but answer different needs.",
      },
      {
        title: "CloudTrail vs Config vs GuardDuty",
        detail:
          "CloudTrail logs who did what; Config tracks how resources are set up and compliance; GuardDuty detects threats.",
      },
      {
        title: "Detect vs aggregate vs investigate",
        detail:
          "GuardDuty, Inspector, and Macie detect; Security Hub aggregates and prioritizes; Detective digs into a finding for the root cause.",
      },
    ],
  },

  // ---- Domain 3: Cloud Technology and Services (34%) ----
  3: {
    lessonSlugs: [
      "ec2-fundamentals",
      "scaling-and-load-balancing",
      "serverless-and-containers",
      "databases-on-aws",
      "vpc-networking",
      "storage-on-aws",
      "ai-ml-and-analytics",
      "messaging-and-integration",
      "monitoring-cloudwatch-cloudtrail",
      "developer-business-and-iot-services",
    ],
    sections: [
      {
        heading: "Compute: Amazon EC2",
        facts: [
          {
            term: "EC2",
            detail:
              "Virtual servers (instances) you launch, stop, and terminate in minutes, billed mainly while running. AWS runs the host and hypervisor; you choose the OS.",
          },
          {
            term: "Instance families",
            detail:
              "General purpose, compute optimized, memory optimized, accelerated computing (GPUs), and storage optimized.",
          },
          {
            term: "Pricing models",
            detail:
              "On-Demand (no commitment), Savings Plans (commit to spend/hour), Reserved Instances (commit to a configuration), Spot (spare capacity, interruptible), Dedicated Hosts (single-tenant hardware for licensing/compliance).",
          },
          {
            term: "Stopping vs storage",
            detail:
              "Stopping an instance stops compute charges, but an attached EBS volume can still cost for storage until deleted.",
          },
        ],
      },
      {
        heading: "Scaling and load balancing",
        facts: [
          {
            term: "EC2 Auto Scaling",
            detail:
              "Holds a group between a minimum and maximum at a desired capacity, scaling out and in with demand and replacing unhealthy instances. No extra charge beyond the instances.",
          },
          {
            term: "Scaling methods",
            detail: "Manual, scheduled, dynamic (incl. target tracking), and predictive.",
          },
          {
            term: "Elastic Load Balancing",
            detail:
              "Single point of contact that distributes traffic across healthy targets in one or more AZs and registers/deregisters Auto Scaling instances automatically.",
          },
          {
            term: "ELB types",
            detail:
              "Application Load Balancer (layer 7, HTTP/HTTPS, content routing); Network Load Balancer (layer 4, TCP/UDP/TLS, very high throughput); Gateway Load Balancer (layer 3, inline third-party appliances).",
          },
        ],
      },
      {
        heading: "Serverless and containers",
        facts: [
          {
            term: "AWS Lambda",
            detail:
              "Runs code with no servers to manage, event-driven, billed per request and compute time while running.",
          },
          {
            term: "Serverless",
            detail:
              "No servers to provision or manage, and it scales automatically with demand.",
          },
          {
            term: "Amazon ECS",
            detail: "AWS-native container orchestration, no separate control plane to run.",
          },
          {
            term: "Amazon EKS",
            detail: "Managed Kubernetes; AWS runs the Kubernetes control plane.",
          },
          {
            term: "AWS Fargate",
            detail:
              "Serverless compute engine for containers; runs ECS or EKS tasks with no EC2 instances to manage.",
          },
          {
            term: "Beanstalk / Lightsail / Batch / Outposts",
            detail:
              "Beanstalk deploys your code for you; Lightsail is a simple server at a fixed monthly price; Batch runs large job queues; Outposts puts AWS hardware in your building.",
          },
        ],
      },
      {
        heading: "Databases",
        facts: [
          {
            term: "Amazon RDS",
            detail:
              "Managed relational database running PostgreSQL, MySQL, MariaDB, Oracle, SQL Server, Db2, and Aurora.",
          },
          {
            term: "Amazon Aurora",
            detail:
              "AWS-built, MySQL- and PostgreSQL-compatible engine inside RDS, tuned for performance and availability.",
          },
          {
            term: "Amazon DynamoDB",
            detail:
              "Fully managed serverless NoSQL key-value database with single-digit millisecond performance at scale.",
          },
          {
            term: "Amazon ElastiCache",
            detail:
              "Managed in-memory cache (Valkey, Memcached, Redis OSS) that speeds hot reads and offloads a database.",
          },
          {
            term: "Amazon Redshift",
            detail:
              "Cloud data warehouse for SQL analytics over large datasets, distinct from RDS's transactional traffic.",
          },
          {
            term: "Neptune / DocumentDB",
            detail:
              "Neptune is the graph database, for highly connected data. DocumentDB is the document database, compatible with MongoDB.",
          },
        ],
      },
      {
        heading: "Networking: Amazon VPC",
        facts: [
          {
            term: "VPC",
            detail: "A logically isolated virtual network you define and control.",
          },
          {
            term: "Subnets",
            detail:
              "IP ranges, each in one AZ; public when the route table routes to an internet gateway, private otherwise.",
          },
          {
            term: "Gateways",
            detail:
              "Internet gateway allows two-way communication for public addresses; NAT gateway gives private instances outbound-only access.",
          },
          {
            term: "Amazon Route 53",
            detail:
              "DNS web service: registers domains, routes traffic, and health-checks resources.",
          },
          {
            term: "Hybrid links",
            detail:
              "Direct Connect is a dedicated private line bypassing the internet; Site-to-Site VPN is an encrypted IPsec tunnel over the internet.",
          },
          {
            term: "Transit Gateway / PrivateLink",
            detail:
              "Transit Gateway is a hub that joins many VPCs and offices. PrivateLink reaches a service privately, without the public internet.",
          },
        ],
      },
      {
        heading: "Storage",
        facts: [
          {
            term: "Three shapes",
            detail:
              "Object (whole files by key, Amazon S3), block (a disk for one instance, Amazon EBS), file (a shared file system, Amazon EFS / FSx).",
          },
          {
            term: "Amazon S3",
            detail:
              "Object storage in buckets, designed for eleven nines of durability. Storage classes trade cost for access: Standard, Intelligent-Tiering, Standard-IA, One Zone-IA, and the Glacier classes down to Deep Archive.",
          },
          {
            term: "Amazon EBS",
            detail:
              "Block volumes for EC2, living in one AZ and replicated within it.",
          },
          {
            term: "Amazon EFS / FSx",
            detail:
              "EFS is a shared, elastic NFS file system for Linux; FSx runs managed third-party file systems such as Windows File Server (SMB).",
          },
          {
            term: "AWS Storage Gateway",
            detail:
              "Hybrid storage that lets on-premises applications use AWS cloud storage with a local cache.",
          },
          {
            term: "AWS Backup / Elastic Disaster Recovery",
            detail:
              "AWS Backup runs one backup plan across many services. Elastic Disaster Recovery keeps servers copied so they can be launched on AWS within minutes.",
          },
        ],
      },
      {
        heading: "AI/ML and analytics",
        facts: [
          {
            term: "Amazon SageMaker AI",
            detail: "Build, train, and deploy your own machine learning models.",
          },
          {
            term: "Ready-made AI",
            detail:
              "Rekognition (image/video), Comprehend (NLP on text), Polly (text to speech), Transcribe (speech to text), Translate (translation), Lex (chat/voice bots), Textract (text and tables from scanned documents).",
          },
          {
            term: "Generative AI",
            detail:
              "Amazon Bedrock builds generative AI apps on foundation models; Amazon Q is the AWS generative AI assistant (Q Business, Q Developer).",
          },
          {
            term: "Analytics",
            detail:
              "Athena (SQL on S3), Glue (serverless ETL), Quick (dashboards, formerly QuickSight), Kinesis (real-time streaming), EMR (big-data frameworks like Spark), OpenSearch Service (search and log analysis).",
          },
        ],
      },
      {
        heading: "Integration and monitoring",
        facts: [
          {
            term: "Amazon SQS",
            detail: "Managed message queue; one message is pulled by one consumer, decoupling producer and consumer.",
          },
          {
            term: "Amazon SNS",
            detail: "Publish/subscribe; one message fans out to many subscribers at once.",
          },
          {
            term: "EventBridge / Step Functions / API Gateway",
            detail:
              "EventBridge routes events by rules; Step Functions orchestrates multi-step workflows; API Gateway is the managed front door for APIs.",
          },
          {
            term: "CloudWatch vs CloudTrail",
            detail:
              "CloudWatch monitors performance (metrics, logs, alarms, dashboards); CloudTrail audits API actions.",
          },
          {
            term: "Health Dashboard / X-Ray",
            detail:
              "Health Dashboard shows AWS service status and account-specific events; X-Ray traces a request across microservices.",
          },
        ],
      },
      {
        heading: "Developer, business, desktop, and IoT services",
        facts: [
          {
            term: "CodeBuild / CodePipeline",
            detail:
              "CodeBuild compiles and tests code. CodePipeline runs every step of a release in order.",
          },
          {
            term: "Amazon Connect / Amazon SES",
            detail:
              "Connect is a contact center in the cloud. SES sends email to customers.",
          },
          {
            term: "WorkSpaces / AppStream 2.0 / Secure Browser",
            detail:
              "A whole virtual desktop; one streamed application; only a browser.",
          },
          {
            term: "AWS Amplify",
            detail:
              "Builds and hosts web and mobile apps.",
          },
          {
            term: "AWS IoT Core",
            detail:
              "Connects devices and sensors to AWS and passes on their messages.",
          },
        ],
      },
    ],
    comparisons: [
      {
        title: "EC2 vs Lambda",
        detail:
          "EC2 gives the most control and operational work; Lambda runs event-driven code with no servers, billed only while it runs.",
      },
      {
        title: "Internet gateway vs NAT gateway",
        detail:
          "Internet gateway allows two-way traffic for public addresses; NAT gateway allows outbound-only for private instances.",
      },
      {
        title: "SQS vs SNS",
        detail:
          "SQS is a queue pulled by one consumer (buffer and decouple); SNS is a topic pushed to many subscribers (fan-out).",
      },
      {
        title: "SNS vs SES",
        detail:
          "SNS sends short alerts to subscribers of a topic; SES sends full emails to customers from your own domain.",
      },
      {
        title: "Direct Connect vs Site-to-Site VPN",
        detail:
          "Direct Connect is a dedicated private connection into AWS that bypasses internet service providers in your network path; Site-to-Site VPN is an encrypted IPsec tunnel over the public internet.",
      },
    ],
  },

  // ---- Domain 4: Billing, Pricing, and Support (12%) ----
  4: {
    lessonSlugs: ["pricing-models", "cost-management-tools", "support-plans"],
    sections: [
      {
        heading: "Pricing principles",
        facts: [
          {
            term: "Pay as you go",
            detail: "Pay for what you consume while you consume it, with no large upfront purchase.",
          },
          {
            term: "Save when you commit",
            detail:
              "Commit to predictable usage for a one- or three-year term to pay less per unit; Savings Plans are the main way.",
          },
          {
            term: "Pay less by using more",
            detail:
              "Tiered pricing for services such as S3 and data transfer out lowers the per-unit price at higher volumes.",
          },
        ],
      },
      {
        heading: "EC2 purchase options",
        facts: [
          {
            term: "On-Demand",
            detail: "Pay by the second, no commitment; for short, spiky, or unpredictable work.",
          },
          {
            term: "Savings Plans",
            detail:
              "Commit to a consistent dollars-per-hour amount for a lower rate with flexibility across instance choices.",
          },
          {
            term: "Reserved Instances",
            detail:
              "Commit to a consistent instance configuration for a lower rate; for steady, known workloads.",
          },
          {
            term: "Spot Instances",
            detail:
              "Spare capacity at a steep discount that AWS can reclaim; for fault-tolerant, interruptible work.",
          },
        ],
      },
      {
        heading: "Free Tier and data transfer",
        facts: [
          {
            term: "Free plan (new accounts)",
            detail:
              "A new account starts with up to 200 USD in credits (100 at sign-up, up to 100 more with use) for up to six months or until credits run out.",
          },
          {
            term: "Always free / short-term trials",
            detail:
              "Over 30 always-free offers up to a monthly limit, plus short-term trials of selected paid services.",
          },
          {
            term: "Data transfer",
            detail:
              "Data in is generally free; data out to the internet is charged after a 100 GB monthly free allowance, then priced in tiers.",
          },
        ],
      },
      {
        heading: "Cost management tools",
        facts: [
          {
            term: "AWS Pricing Calculator",
            detail: "Estimates the cost of a planned design before you build it.",
          },
          {
            term: "AWS Cost Explorer",
            detail:
              "Views and forecasts actual cost and usage (up to the last 13 months) with trends and recommendations.",
          },
          {
            term: "AWS Budgets",
            detail:
              "Sets custom budgets and alerts you when cost or usage crosses (or is forecast to cross) a threshold.",
          },
          {
            term: "Cost and Usage Report (CUR)",
            detail:
              "The most detailed billing data, written to an S3 bucket for deep analysis or chargeback.",
          },
          {
            term: "Billing console",
            detail:
              "The dashboard for spend summary, credits, and activating cost allocation tags.",
          },
          {
            term: "Consolidated billing (Organizations)",
            detail:
              "One bill across accounts with combined-usage volume discounts at no extra fee.",
          },
          {
            term: "Cost allocation tags",
            detail:
              "Key-value labels that attribute costs to teams; must be activated in the Billing console.",
          },
        ],
      },
      {
        heading: "Support plans and Trusted Advisor",
        facts: [
          {
            term: "Basic Support",
            detail:
              "Free for every account. Account and billing questions, quota increases, documentation, and a few Trusted Advisor checks. No technical cases.",
          },
          {
            term: "Business Support+",
            detail:
              "The cheapest paid plan. Technical cases, 24/7 engineers by phone, web, and chat, the full Trusted Advisor checks, and under 30 minutes when a business-critical system is down.",
          },
          {
            term: "Enterprise Support",
            detail:
              "Adds a designated Technical Account Manager and a response in under 15 minutes for a business-critical outage.",
          },
          {
            term: "Unified Operations",
            detail:
              "The top plan. 5 minutes from an Incident Management Engineer, Domain Specialist Engineers, and 24/7 monitoring of your workloads.",
          },
          {
            term: "Old plan names",
            detail:
              "Developer and Business became Business Support+; Enterprise On-Ramp became Enterprise Support. The old plans end on January 1, 2027.",
          },
          {
            term: "AWS Trusted Advisor",
            detail:
              "Inspects an account against best practices across cost optimization, performance, security, fault tolerance, service limits, and operational excellence. The full set needs Business Support+ or higher.",
          },
          {
            term: "AWS Health",
            detail:
              "The Health Dashboard is free for everyone. The Health API needs Business Support+ or higher.",
          },
        ],
      },
      {
        heading: "Getting help outside the plans",
        facts: [
          {
            term: "re:Post and Knowledge Center",
            detail:
              "re:Post is the community question-and-answer site. The Knowledge Center is AWS's own answers to common questions.",
          },
          {
            term: "Prescriptive Guidance",
            detail:
              "Strategies, guides, and patterns for migration and modernization projects.",
          },
          {
            term: "Professional Services",
            detail:
              "The AWS consulting team you hire for a large project.",
          },
          {
            term: "Trust and Safety team",
            detail:
              "Where you report spam, attacks, or other abuse coming from AWS resources.",
          },
          {
            term: "Partner Network and Marketplace",
            detail:
              "Partners get training, events, and volume discounts. Marketplace sells third-party software on your AWS bill.",
          },
        ],
      },
    ],
    comparisons: [
      {
        title: "Calculator vs Cost Explorer",
        detail:
          "The Pricing Calculator estimates a planned workload before you build it; Cost Explorer analyzes what existing workloads have already cost.",
      },
      {
        title: "Cost Explorer vs Budgets",
        detail:
          "Cost Explorer is analysis after the fact; Budgets warns you before you cross a threshold.",
      },
      {
        title: "Business Support+ vs Enterprise Support",
        detail:
          "Both answer technical cases around the clock and give the full Trusted Advisor checks. Enterprise Support adds a designated Technical Account Manager and a faster response to the worst outages.",
      },
    ],
  },
};
