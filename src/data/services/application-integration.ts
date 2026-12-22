import type { ServiceEntry } from "../../lib/types";

export const applicationIntegration: ServiceEntry[] = [
  {
    id: "amazon-eventbridge",
    name: "Amazon EventBridge",
    shortName: "EventBridge",
    domain: 3,
    category: "Application Integration",
    purpose:
      "A serverless event bus. Events come in from AWS services, your applications, and other companies' software, and rules send each one to its target.",
    whenToUse:
      "Use it to make applications react to events without writing the code that connects them.",
    reference: {
      label: "What is Amazon EventBridge?",
      url: "https://docs.aws.amazon.com/eventbridge/latest/userguide/eb-what-is.html",
    },
    lastVerified: "2026-07-29",
    aliases: [
      "EventBridge",
      "event bus",
      "event router",
      "event-driven",
    ],
    relatedTerms: ["event bus", "events", "event-driven", "routing rules"],
    relatedServices: ["amazon-sns", "amazon-sqs"],
  },
  {
    id: "amazon-sns",
    name: "Amazon SNS",
    shortName: "SNS",
    domain: 3,
    category: "Application Integration",
    purpose:
      "Publish/subscribe messaging. You send one message to a topic, and all its subscribers get it at once.",
    whenToUse:
      "Use it when one event has to reach many receivers, such as several systems, email addresses, or queues.",
    reference: {
      label: "What is Amazon SNS?",
      url: "https://docs.aws.amazon.com/sns/latest/dg/welcome.html",
    },
    lastVerified: "2026-07-29",
    aliases: [
      "SNS",
      "Simple Notification Service",
      "pub/sub",
      "publish subscribe",
      "notifications",
    ],
    relatedTerms: ["pub/sub", "notifications", "fan-out", "topics"],
    relatedServices: ["amazon-sqs", "amazon-eventbridge"],
  },
  {
    id: "amazon-sqs",
    name: "Amazon SQS",
    shortName: "SQS",
    domain: 3,
    category: "Application Integration",
    purpose:
      "A managed message queue. One part of an application puts messages in, and another takes them out when it is ready.",
    whenToUse:
      "Use it to decouple two parts of an application, so that a slow one does not hold up the other.",
    reference: {
      label: "What is Amazon SQS?",
      url: "https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/welcome.html",
    },
    lastVerified: "2026-07-29",
    aliases: [
      "SQS",
      "Simple Queue Service",
      "message queue",
      "queue",
    ],
    relatedTerms: ["message queue", "decoupling", "buffer", "asynchronous"],
    relatedServices: ["amazon-sns", "amazon-eventbridge"],
  },
  {
    id: "aws-step-functions",
    name: "AWS Step Functions",
    shortName: "Step Functions",
    domain: 3,
    category: "Application Integration",
    purpose:
      "Runs workflows with several steps, and handles their order, branches, retries, and errors. It is serverless.",
    whenToUse:
      "Use it when a process goes through several services and you do not want to code the coordination yourself.",
    reference: {
      label: "What is AWS Step Functions?",
      url: "https://docs.aws.amazon.com/step-functions/latest/dg/welcome.html",
    },
    lastVerified: "2026-07-29",
    aliases: [
      "Step Functions",
      "workflow",
      "orchestration",
      "state machine",
    ],
    relatedTerms: ["workflow", "orchestration", "state machine", "steps"],
  },
];
