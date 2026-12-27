import type { Question } from "../../lib/types";

export const domain2: Question[] = [
  {
    id: "d2-shared-responsibility-01",
    domain: 2,
    type: "single",
    topic: "Shared Responsibility Model",
    stem: "A company runs an application on Amazon EC2 instances. Under the AWS Shared Responsibility Model, which task is the company's responsibility?",
    options: [
      { id: "a", text: "Maintaining the physical security of the data centers" },
      { id: "b", text: "Patching the hypervisor on the EC2 host" },
      { id: "c", text: "Patching the guest operating system on its instances" },
      { id: "d", text: "Replacing failed physical hardware" },
    ],
    correct: ["c"],
    explanation:
      "AWS is responsible for security of the cloud (facilities, hardware, and the virtualization layer). The customer is responsible for security in the cloud, which for EC2 includes the guest OS, including its patches, plus applications, data, and access control. Physical data center security, replacing failed hardware, and patching the hypervisor on the EC2 host all stay with AWS, so they are not the company's responsibility.",
    reference: {
      label: "AWS Shared Responsibility Model",
      url: "https://aws.amazon.com/compliance/shared-responsibility-model/",
    },
    lastVerified: "2026-12-27",
  },
  {
    id: "d2-guardduty-01",
    domain: 2,
    type: "single",
    topic: "Threat detection",
    stem: "A security team wants continuous, intelligent threat detection that analyzes VPC flow logs, DNS logs, and AWS CloudTrail events to flag unusual or malicious activity. Which service is purpose-built for this?",
    options: [
      { id: "a", text: "Amazon GuardDuty" },
      { id: "b", text: "Amazon Inspector" },
      { id: "c", text: "AWS Trusted Advisor" },
      { id: "d", text: "AWS Config" },
    ],
    correct: ["a"],
    explanation:
      "GuardDuty continuously analyzes those exact data sources for threats. Inspector assesses workloads for software vulnerabilities, Trusted Advisor checks best practices, and Config records and evaluates resource configurations.",
    reference: {
      label: "What is Amazon GuardDuty?",
      url: "https://docs.aws.amazon.com/guardduty/latest/ug/what-is-guardduty.html",
    },
    lastVerified: "2026-12-27",
  },
  {
    id: "d2-iam-bestpractice-multi-01",
    domain: 2,
    type: "multi",
    topic: "Identity and access management",
    stem: "Which TWO actions follow AWS access-management best practices for a new account? (Choose two.)",
    options: [
      { id: "a", text: "Enable multi-factor authentication on the root user." },
      { id: "b", text: "Use the root user for all daily administrative work." },
      { id: "c", text: "Grant IAM identities only the permissions they need for their tasks." },
      { id: "d", text: "Create access keys for the root user and rotate them regularly." },
      { id: "e", text: "Give every developer an IAM user with permanent access keys." },
    ],
    correct: ["a", "c"],
    explanation:
      "Protecting the root user with MFA and applying least privilege are core best practices. The root user should not be used for daily work, AWS recommends not creating access keys for the root user at all rather than creating them and planning to rotate them, and human users should use federation with temporary credentials instead of IAM users with permanent access keys.",
    reference: {
      label: "Security best practices in IAM",
      url: "https://docs.aws.amazon.com/IAM/latest/UserGuide/best-practices.html",
    },
    lastVerified: "2026-12-27",
  },
  {
    id: "d2-match-01",
    domain: 2,
    type: "multi",
    topic: "Choosing the right service",
    stem: "A shop is building an app and lists what it needs. Which TWO needs are next to the right service? (Choose two.)",
    options: [
      { id: "a", text: "Let shoppers sign in with a Google account: Amazon Cognito" },
      { id: "b", text: "An HTTPS certificate for the website: AWS Certificate Manager" },
      { id: "c", text: "A database password that changes every month: AWS KMS" },
      { id: "d", text: "The audit reports on AWS's own controls: Amazon Inspector" },
      { id: "e", text: "A warning when somebody uses a stolen access key: AWS Shield" },
    ],
    correct: ["a", "b"],
    explanation:
      "Cognito signs people in to your app, with a password of their own or through a provider such as Google. Certificate Manager issues and renews the certificates behind HTTPS. A password that has to change belongs in Secrets Manager, because KMS keeps encryption keys. AWS's audit reports are in Artifact, while Inspector looks for known holes in your software. GuardDuty notices when a stolen access key is used, and Shield protects your app from DDoS attacks.",
    reference: {
      label: "Security, identity, and compliance services",
      url: "https://docs.aws.amazon.com/whitepapers/latest/aws-overview/security-services.html",
    },
    lastVerified: "2026-12-27",
  },
];
