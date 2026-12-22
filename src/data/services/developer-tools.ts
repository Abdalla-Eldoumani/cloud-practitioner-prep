import type { ServiceEntry } from "../../lib/types";

export const developerTools: ServiceEntry[] = [
  {
    id: "aws-cli",
    name: "AWS CLI",
    shortName: "CLI",
    domain: 3,
    category: "Developer Tools",
    purpose: "Controls AWS from a terminal or a script.",
    whenToUse:
      "Use it to automate a task instead of clicking through the console.",
    reference: {
      label: "What is the AWS Command Line Interface?",
      url: "https://docs.aws.amazon.com/cli/latest/userguide/cli-chap-welcome.html",
    },
    lastVerified: "2026-07-29",
    aliases: [
      "CLI",
      "command line interface",
      "AWS Command Line Interface",
      "command line",
    ],
    relatedTerms: ["command line", "terminal", "scripting", "automation"],
  },
  {
    id: "aws-codebuild",
    name: "AWS CodeBuild",
    shortName: "CodeBuild",
    domain: 3,
    category: "Developer Tools",
    purpose:
      "Compiles your source code, runs its tests, and produces software that is ready to deploy.",
    whenToUse:
      "Use it to build and test code automatically without running your own build servers.",
    reference: {
      label: "What is AWS CodeBuild?",
      url: "https://docs.aws.amazon.com/codebuild/latest/userguide/welcome.html",
    },
    lastVerified: "2026-07-29",
    aliases: [
      "CodeBuild",
      "build service",
      "continuous integration",
      "CI",
    ],
    relatedTerms: ["build", "continuous integration", "compile", "test"],
  },
  {
    id: "aws-codepipeline",
    name: "AWS CodePipeline",
    shortName: "CodePipeline",
    domain: 3,
    category: "Developer Tools",
    purpose:
      "Automates a release: every code change goes through build, test, and deploy steps.",
    whenToUse:
      "Use it to get changes into production without doing each step by hand.",
    reference: {
      label: "What is AWS CodePipeline?",
      url: "https://docs.aws.amazon.com/codepipeline/latest/userguide/welcome.html",
    },
    lastVerified: "2026-07-29",
    aliases: [
      "CodePipeline",
      "release pipeline",
      "continuous delivery",
      "CI/CD",
    ],
    relatedTerms: ["pipeline", "continuous delivery", "release", "automation"],
  },
  {
    id: "aws-x-ray",
    name: "AWS X-Ray",
    shortName: "X-Ray",
    domain: 3,
    category: "Developer Tools",
    purpose:
      "Traces requests as they travel through the services of an application.",
    whenToUse: "Use it to find out where a request is slow or fails.",
    reference: {
      label: "What is AWS X-Ray?",
      url: "https://docs.aws.amazon.com/xray/latest/devguide/aws-xray.html",
    },
    lastVerified: "2026-07-29",
    aliases: [
      "X-Ray",
      "tracing",
      "distributed tracing",
      "request tracing",
    ],
    relatedTerms: ["tracing", "debugging", "distributed", "performance"],
  },
];
