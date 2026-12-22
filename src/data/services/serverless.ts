import type { ServiceEntry } from "../../lib/types";

export const serverless: ServiceEntry[] = [
  {
    id: "aws-fargate",
    name: "AWS Fargate",
    shortName: "Fargate",
    domain: 3,
    category: "Serverless",
    purpose:
      "Runs containers without any servers for you to manage. It works with Amazon ECS and Amazon EKS.",
    whenToUse:
      "Use it when you want the containers but not the EC2 instances behind them.",
    reference: {
      label: "AWS Fargate",
      url: "https://aws.amazon.com/fargate/",
    },
    lastVerified: "2026-07-29",
    aliases: [
      "Fargate",
      "serverless containers",
      "serverless compute for containers",
    ],
    relatedTerms: ["serverless", "container", "no server management"],
    relatedServices: ["amazon-ec2", "aws-lambda"],
  },
  {
    id: "aws-lambda",
    name: "AWS Lambda",
    shortName: "Lambda",
    domain: 3,
    category: "Serverless",
    purpose:
      "Runs your code when something happens, with no servers to manage.",
    whenToUse:
      "Use it for short pieces of code. You pay only for the time they run.",
    reference: {
      label: "What is AWS Lambda?",
      url: "https://docs.aws.amazon.com/lambda/latest/dg/welcome.html",
    },
    lastVerified: "2026-07-29",
    aliases: ["Lambda", "functions", "serverless functions", "function as a service"],
    relatedTerms: ["serverless", "event-driven", "function", "trigger"],
    relatedServices: ["amazon-ec2", "aws-fargate"],
  },
];
