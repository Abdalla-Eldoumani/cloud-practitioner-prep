import type { ServiceEntry } from "../../lib/types";

export const compute: ServiceEntry[] = [
  {
    id: "aws-batch",
    name: "AWS Batch",
    shortName: "Batch",
    domain: 3,
    category: "Compute",
    purpose: "Runs batch jobs, and sets up and scales the compute behind them.",
    whenToUse:
      "Use it when many jobs are waiting to run and you do not want to manage a cluster for them.",
    reference: {
      label: "What is AWS Batch?",
      url: "https://docs.aws.amazon.com/batch/latest/userguide/what-is-batch.html",
    },
    lastVerified: "2026-07-29",
    aliases: ["Batch", "batch processing", "batch jobs", "job scheduling"],
    relatedTerms: ["batch computing", "job queue", "compute environment"],
  },
  {
    id: "amazon-ec2",
    name: "Amazon EC2",
    shortName: "EC2",
    domain: 3,
    category: "Compute",
    purpose:
      "Virtual servers in the cloud. You choose the size and pay for what you run.",
    whenToUse:
      "Use it when you need full control of the operating system and the software on a server.",
    reference: {
      label: "What is Amazon EC2?",
      url: "https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/concepts.html",
    },
    lastVerified: "2026-07-29",
    aliases: [
      "EC2",
      "Elastic Compute Cloud",
      "virtual machines",
      "virtual servers",
      "instances",
    ],
    relatedTerms: ["compute", "instance type", "Amazon Machine Image"],
    relatedServices: ["aws-lambda", "aws-fargate"],
  },
  {
    id: "aws-elastic-beanstalk",
    name: "AWS Elastic Beanstalk",
    shortName: "Elastic Beanstalk",
    domain: 3,
    category: "Compute",
    purpose:
      "Takes your application code and sets up what it needs to run: servers, load balancing, scaling, and health monitoring.",
    whenToUse:
      "Use it to get a web application online without setting up each of those pieces yourself.",
    reference: {
      label: "What is AWS Elastic Beanstalk?",
      url: "https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/Welcome.html",
    },
    lastVerified: "2026-07-29",
    aliases: ["Elastic Beanstalk", "Beanstalk", "platform as a service", "PaaS"],
    relatedTerms: ["application deployment", "web application", "environment"],
  },
  {
    id: "amazon-lightsail",
    name: "Amazon Lightsail",
    shortName: "Lightsail",
    domain: 3,
    category: "Compute",
    purpose:
      "A virtual server, storage, and networking in one plan at a predictable price.",
    whenToUse:
      "Use it for a small website or application when you want a simple start.",
    reference: {
      label: "What is Amazon Lightsail?",
      url: "https://docs.aws.amazon.com/lightsail/latest/userguide/what-is-amazon-lightsail.html",
    },
    lastVerified: "2026-07-29",
    aliases: ["Lightsail", "virtual private server", "VPS", "simple hosting"],
    relatedTerms: ["bundled plan", "predictable pricing", "small workloads"],
  },
  {
    id: "aws-outposts",
    name: "AWS Outposts",
    shortName: "Outposts",
    domain: 3,
    category: "Compute",
    purpose:
      "AWS hardware in your own data center, as racks or servers that AWS owns and operates.",
    whenToUse:
      "Use it when a workload has to stay on premises, for low latency or data residency, but you want the same AWS services and tools.",
    reference: {
      label: "What is AWS Outposts?",
      url: "https://docs.aws.amazon.com/outposts/latest/userguide/what-is-outposts.html",
    },
    lastVerified: "2026-07-29",
    aliases: ["Outposts", "hybrid cloud", "on-premises AWS"],
    relatedTerms: [
      "hybrid",
      "data residency",
      "low latency",
      "on-premises",
      "form factor",
    ],
  },
];
