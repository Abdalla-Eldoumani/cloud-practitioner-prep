import type { ServiceEntry } from "../../lib/types";

export const frontendWebMobile: ServiceEntry[] = [
  {
    id: "aws-amplify",
    name: "AWS Amplify",
    shortName: "Amplify",
    domain: 3,
    category: "Frontend Web and Mobile",
    purpose: "Tools for building and hosting web and mobile applications.",
    whenToUse:
      "Use it to put an app online, with sign-in and data if it needs them, without setting up servers.",
    reference: {
      label: "Welcome to AWS Amplify Hosting",
      url: "https://docs.aws.amazon.com/amplify/latest/userguide/welcome.html",
    },
    lastVerified: "2026-07-29",
    aliases: [
      "Amplify",
      "full-stack",
      "web hosting",
      "mobile backend",
    ],
    relatedTerms: ["full-stack", "front end", "hosting", "mobile"],
  },
];
