import type { ServiceEntry } from "../../lib/types";

// AWS category: Frontend Web and Mobile. In-scope set: AWS Amplify.
// Authored against the official in-scope appendix; each entry carries a sourced
// reference and a lastVerified date. Expected ids: see expected-manifest.ts.
export const frontendWebMobile: ServiceEntry[] = [
  {
    id: "aws-amplify",
    name: "AWS Amplify",
    shortName: "Amplify",
    domain: 3,
    category: "Frontend Web and Mobile",
    purpose:
      "A set of tools and services for building, deploying, and hosting full-stack web and mobile applications.",
    whenToUse:
      "Reach for it when you want to build and ship a web or mobile front end with backend features like auth and data, and host it, without assembling each piece separately.",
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
