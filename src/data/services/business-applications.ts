import type { ServiceEntry } from "../../lib/types";

export const businessApplications: ServiceEntry[] = [
  {
    id: "amazon-connect",
    name: "Amazon Connect",
    shortName: "Connect",
    domain: 3,
    category: "Business Applications",
    purpose:
      "A contact center in the cloud, for customer support by voice and chat.",
    whenToUse:
      "Use it to set up a call center without buying any phone hardware.",
    reference: {
      label: "What is Connect Customer?",
      url: "https://docs.aws.amazon.com/connect/latest/adminguide/what-is-amazon-connect.html",
    },
    lastVerified: "2026-07-29",
    aliases: [
      "Connect",
      "Amazon Connect Customer",
      "Connect Customer",
      "contact center",
      "call center",
      "customer support",
    ],
    relatedTerms: ["contact center", "call center", "voice", "chat"],
  },
  {
    id: "amazon-ses",
    name: "Amazon SES",
    shortName: "SES",
    domain: 3,
    category: "Business Applications",
    purpose: "Sends and receives email from your own domain.",
    whenToUse:
      "Use it for receipts, newsletters, and other email that an application sends to customers.",
    reference: {
      label: "What is Amazon SES?",
      url: "https://docs.aws.amazon.com/ses/latest/dg/Welcome.html",
    },
    lastVerified: "2026-07-29",
    aliases: [
      "SES",
      "Simple Email Service",
      "email",
      "email sending",
    ],
    relatedTerms: ["email", "transactional email", "bulk email", "notifications"],
  },
];
