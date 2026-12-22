import type { ServiceEntry } from "../../lib/types";

export const securityIdentityCompliance: ServiceEntry[] = [
  {
    id: "aws-iam",
    name: "AWS Identity and Access Management (IAM)",
    shortName: "IAM",
    domain: 2,
    category: "Security, Identity, and Compliance",
    purpose:
      "Controls who can sign in to your AWS account and what they can do there.",
    whenToUse:
      "Use it to give people and applications access to AWS, with only the permissions they need.",
    reference: {
      label: "What is IAM?",
      url: "https://docs.aws.amazon.com/IAM/latest/UserGuide/introduction.html",
    },
    lastVerified: "2026-07-29",
    aliases: [
      "IAM",
      "Identity and Access Management",
      "permissions",
      "policies",
      "roles",
    ],
    relatedTerms: [
      "identity and access management",
      "permissions",
      "least privilege",
      "policy",
      "role",
    ],
    relatedServices: ["aws-iam-identity-center"],
  },
  {
    id: "aws-iam-identity-center",
    name: "AWS IAM Identity Center",
    shortName: "IAM Identity Center",
    domain: 2,
    category: "Security, Identity, and Compliance",
    purpose:
      "One sign-in for your workforce to many AWS accounts and applications.",
    whenToUse:
      "Use it when employees should sign in once instead of having a separate user in every account.",
    reference: {
      label: "What is IAM Identity Center?",
      url: "https://docs.aws.amazon.com/singlesignon/latest/userguide/what-is.html",
    },
    lastVerified: "2026-07-29",
    aliases: [
      "IAM Identity Center",
      "single sign-on",
      "SSO",
      "AWS SSO",
      "workforce identity",
    ],
    relatedTerms: [
      "single sign-on",
      "centralized access",
      "workforce identity",
      "multi-account",
    ],
    relatedServices: ["aws-iam"],
  },
  {
    id: "amazon-cognito",
    name: "Amazon Cognito",
    shortName: "Cognito",
    domain: 2,
    category: "Security, Identity, and Compliance",
    purpose: "Adds sign-up and sign-in to your own web and mobile apps.",
    whenToUse:
      "Use it for the users of an app you build, with their own password or a social or company login.",
    reference: {
      label: "What is Amazon Cognito?",
      url: "https://docs.aws.amazon.com/cognito/latest/developerguide/what-is-amazon-cognito.html",
    },
    lastVerified: "2026-07-29",
    aliases: [
      "Cognito",
      "user sign-in",
      "authentication",
      "user pools",
      "customer identity",
    ],
    relatedTerms: [
      "user sign-in",
      "authentication",
      "app users",
      "identity provider",
    ],
  },
  {
    id: "aws-kms",
    name: "AWS Key Management Service (AWS KMS)",
    shortName: "KMS",
    domain: 2,
    category: "Security, Identity, and Compliance",
    purpose: "Creates and controls the keys that encrypt your data.",
    whenToUse:
      "Use it to encrypt data in services such as S3, EBS, and RDS, decide who can use each key, and keep a record of its use.",
    reference: {
      label: "What is AWS KMS?",
      url: "https://docs.aws.amazon.com/kms/latest/developerguide/overview.html",
    },
    lastVerified: "2026-07-29",
    aliases: [
      "KMS",
      "Key Management Service",
      "encryption keys",
      "managed keys",
    ],
    relatedTerms: [
      "encryption keys",
      "encryption",
      "key management",
      "data protection",
    ],
    relatedServices: ["aws-cloudhsm"],
  },
  {
    id: "aws-cloudhsm",
    name: "AWS CloudHSM",
    shortName: "CloudHSM",
    domain: 2,
    category: "Security, Identity, and Compliance",
    purpose:
      "Hardware security modules that no other customer shares, for encryption keys only you control.",
    whenToUse:
      "Use it when a rule says the keys must be on hardware of your own. Otherwise AWS KMS is simpler.",
    reference: {
      label: "What is AWS CloudHSM?",
      url: "https://docs.aws.amazon.com/cloudhsm/latest/userguide/introduction.html",
    },
    lastVerified: "2026-07-29",
    aliases: [
      "CloudHSM",
      "hardware security module",
      "HSM",
      "dedicated key store",
    ],
    relatedTerms: [
      "hardware security module",
      "dedicated keys",
      "FIPS",
      "single tenant",
    ],
    relatedServices: ["aws-kms"],
  },
  {
    id: "aws-secrets-manager",
    name: "AWS Secrets Manager",
    shortName: "Secrets Manager",
    domain: 2,
    category: "Security, Identity, and Compliance",
    purpose:
      "Stores database passwords, API keys, and other secrets, and rotates them automatically.",
    whenToUse: "Use it to keep credentials out of your code.",
    reference: {
      label: "What is AWS Secrets Manager?",
      url: "https://docs.aws.amazon.com/secretsmanager/latest/userguide/intro.html",
    },
    lastVerified: "2026-07-29",
    aliases: [
      "Secrets Manager",
      "secrets",
      "credentials",
      "secret rotation",
    ],
    relatedTerms: [
      "secrets",
      "credentials",
      "rotation",
      "database password",
    ],
  },
  {
    id: "aws-certificate-manager",
    name: "AWS Certificate Manager (ACM)",
    shortName: "ACM",
    domain: 2,
    category: "Security, Identity, and Compliance",
    purpose: "Provides and renews the SSL/TLS certificates that HTTPS needs.",
    whenToUse:
      "Use it when a website or application needs a certificate and nobody should have to remember to renew it.",
    reference: {
      label: "What is AWS Certificate Manager?",
      url: "https://docs.aws.amazon.com/acm/latest/userguide/acm-overview.html",
    },
    lastVerified: "2026-07-29",
    aliases: [
      "ACM",
      "Certificate Manager",
      "TLS/SSL certificates",
      "SSL certificates",
      "HTTPS certificates",
    ],
    relatedTerms: [
      "TLS certificate",
      "SSL certificate",
      "HTTPS",
      "certificate renewal",
    ],
  },
  {
    id: "aws-directory-service",
    name: "AWS Directory Service",
    shortName: "Directory Service",
    domain: 2,
    category: "Security, Identity, and Compliance",
    purpose:
      "Managed Microsoft Active Directory in AWS, or a connection to the one you already run.",
    whenToUse: "Use it when your workloads depend on Active Directory.",
    reference: {
      label: "What is AWS Directory Service?",
      url: "https://docs.aws.amazon.com/directoryservice/latest/admin-guide/what_is.html",
    },
    lastVerified: "2026-07-29",
    aliases: [
      "Directory Service",
      "Managed Microsoft AD",
      "Active Directory",
      "managed directory",
    ],
    relatedTerms: [
      "active directory",
      "managed directory",
      "domain join",
      "LDAP",
    ],
  },
  {
    id: "aws-ram",
    name: "AWS Resource Access Manager (AWS RAM)",
    shortName: "RAM",
    domain: 2,
    category: "Security, Identity, and Compliance",
    purpose: "Shares AWS resources with other AWS accounts.",
    whenToUse:
      "Use it to share things such as subnets and transit gateways instead of creating them again in each account.",
    reference: {
      label: "What is AWS RAM?",
      url: "https://docs.aws.amazon.com/ram/latest/userguide/what-is.html",
    },
    lastVerified: "2026-07-29",
    aliases: [
      "RAM",
      "Resource Access Manager",
      "resource sharing",
      "share resources",
    ],
    relatedTerms: [
      "resource sharing",
      "cross-account",
      "shared resources",
      "organization sharing",
    ],
  },
  {
    id: "amazon-guardduty",
    name: "Amazon GuardDuty",
    shortName: "GuardDuty",
    domain: 2,
    category: "Security, Identity, and Compliance",
    purpose:
      "Threat detection. It watches your accounts and workloads for malicious or unauthorized activity.",
    whenToUse:
      "Use it to find out about things like stolen credentials or unusual API calls, with no agents to install.",
    reference: {
      label: "What is Amazon GuardDuty?",
      url: "https://docs.aws.amazon.com/guardduty/latest/ug/what-is-guardduty.html",
    },
    lastVerified: "2026-07-29",
    aliases: [
      "GuardDuty",
      "threat detection",
      "intrusion detection",
      "anomaly detection",
    ],
    relatedTerms: [
      "threat detection",
      "malicious activity",
      "continuous monitoring",
      "findings",
    ],
    relatedServices: ["amazon-inspector", "amazon-macie", "amazon-detective"],
  },
  {
    id: "amazon-inspector",
    name: "Amazon Inspector",
    shortName: "Inspector",
    domain: 2,
    category: "Security, Identity, and Compliance",
    purpose:
      "Scans your workloads for software vulnerabilities and unintended network exposure.",
    whenToUse:
      "Use it to find out what to patch first on EC2 instances, container images, and Lambda functions.",
    reference: {
      label: "What is Amazon Inspector?",
      url: "https://docs.aws.amazon.com/inspector/latest/user/what-is-inspector.html",
    },
    lastVerified: "2026-07-29",
    aliases: [
      "Inspector",
      "vulnerability scanning",
      "vulnerability assessment",
      "vulnerability management",
    ],
    relatedTerms: [
      "vulnerability scanning",
      "CVE",
      "patching",
      "network exposure",
    ],
    relatedServices: ["amazon-guardduty", "amazon-macie", "amazon-detective"],
  },
  {
    id: "amazon-macie",
    name: "Amazon Macie",
    shortName: "Macie",
    domain: 2,
    category: "Security, Identity, and Compliance",
    purpose:
      "Finds sensitive data in Amazon S3 with machine learning and pattern matching.",
    whenToUse:
      "Use it to find out whether personal data is sitting in your buckets.",
    reference: {
      label: "What is Amazon Macie?",
      url: "https://docs.aws.amazon.com/macie/latest/user/what-is-macie.html",
    },
    lastVerified: "2026-07-29",
    aliases: [
      "Macie",
      "data discovery",
      "sensitive data discovery",
      "PII discovery",
    ],
    relatedTerms: [
      "sensitive data",
      "data discovery",
      "PII",
      "S3 data protection",
    ],
    relatedServices: ["amazon-guardduty", "amazon-inspector", "amazon-detective"],
  },
  {
    id: "amazon-detective",
    name: "Amazon Detective",
    shortName: "Detective",
    domain: 2,
    category: "Security, Identity, and Compliance",
    purpose:
      "Helps you investigate a security finding by showing what happened around it over time.",
    whenToUse: "Use it after an alert, to find the root cause.",
    reference: {
      label: "What is Amazon Detective?",
      url: "https://docs.aws.amazon.com/detective/latest/userguide/what-is-detective.html",
    },
    lastVerified: "2026-07-29",
    aliases: [
      "Detective",
      "investigation",
      "root cause analysis",
      "security investigation",
    ],
    relatedTerms: [
      "investigation",
      "root cause",
      "security analysis",
      "incident analysis",
    ],
    relatedServices: ["amazon-guardduty", "amazon-inspector", "amazon-macie"],
  },
  {
    id: "aws-shield",
    name: "AWS Shield",
    shortName: "Shield",
    domain: 2,
    category: "Security, Identity, and Compliance",
    purpose: "Protects applications on AWS from DDoS attacks.",
    whenToUse:
      "Every AWS customer has Shield Standard at no extra cost. Shield Advanced is for applications with more at risk.",
    reference: {
      label: "How AWS Shield and Shield Advanced work",
      url: "https://docs.aws.amazon.com/waf/latest/developerguide/ddos-overview.html",
    },
    lastVerified: "2026-07-29",
    aliases: [
      "Shield",
      "DDoS protection",
      "DDoS mitigation",
      "Shield Advanced",
    ],
    relatedTerms: [
      "DDoS protection",
      "denial of service",
      "attack mitigation",
      "availability",
    ],
    relatedServices: ["aws-waf"],
  },
  {
    id: "aws-waf",
    name: "AWS WAF",
    shortName: "WAF",
    domain: 2,
    category: "Security, Identity, and Compliance",
    purpose:
      "A web application firewall. It filters HTTP and HTTPS requests by rules you set.",
    whenToUse:
      "Use it against SQL injection, cross-site scripting, and other bad requests, in front of a CloudFront distribution, an Application Load Balancer, or an API Gateway REST API.",
    reference: {
      label: "What is AWS WAF?",
      url: "https://docs.aws.amazon.com/waf/latest/developerguide/what-is-aws-waf.html",
    },
    lastVerified: "2026-07-29",
    aliases: [
      "WAF",
      "web application firewall",
      "request filtering",
      "web ACL",
    ],
    relatedTerms: [
      "web application firewall",
      "SQL injection",
      "cross-site scripting",
      "request filtering",
    ],
    relatedServices: ["aws-shield"],
  },
  {
    id: "aws-firewall-manager",
    name: "AWS Firewall Manager",
    shortName: "Firewall Manager",
    domain: 2,
    category: "Security, Identity, and Compliance",
    purpose:
      "Manages firewall rules for all the accounts in an organization from one place.",
    whenToUse:
      "Use it when many accounts need the same WAF rules, Shield protections, and security groups.",
    reference: {
      label: "What is AWS Firewall Manager?",
      url: "https://docs.aws.amazon.com/waf/latest/developerguide/fms-chapter.html",
    },
    lastVerified: "2026-07-29",
    aliases: [
      "Firewall Manager",
      "central firewall management",
      "firewall policy",
      "FMS",
    ],
    relatedTerms: [
      "central firewall management",
      "policy enforcement",
      "multi-account",
      "organization-wide rules",
    ],
  },
  {
    id: "aws-security-hub",
    name: "AWS Security Hub",
    shortName: "Security Hub",
    domain: 2,
    category: "Security, Identity, and Compliance",
    purpose:
      "Collects security findings from AWS services and partner tools and puts the most important first. AWS now splits it in two: Security Hub CSPM runs the standards and best-practice checks, and Security Hub correlates and prioritizes the findings.",
    whenToUse:
      "Use it to see the findings of services like GuardDuty, Inspector, and Macie in one place.",
    reference: {
      label: "What are Security Hub and Security Hub CSPM?",
      url: "https://docs.aws.amazon.com/securityhub/latest/userguide/what-are-securityhub-services.html",
    },
    lastVerified: "2026-07-29",
    aliases: [
      "Security Hub",
      "Security Hub CSPM",
      "security posture",
      "findings aggregation",
      "security dashboard",
    ],
    relatedTerms: [
      "security posture",
      "findings",
      "compliance checks",
      "aggregation",
    ],
  },
  {
    id: "aws-artifact",
    name: "AWS Artifact",
    shortName: "Artifact",
    domain: 2,
    category: "Security, Identity, and Compliance",
    purpose:
      "AWS's own compliance reports to download, and agreements with AWS to accept.",
    whenToUse:
      "Use it when an auditor or a customer asks for proof that AWS complies, such as a SOC or PCI report, or when you need an agreement such as a BAA.",
    reference: {
      label: "What is AWS Artifact?",
      url: "https://docs.aws.amazon.com/artifact/latest/ug/what-is-aws-artifact.html",
    },
    lastVerified: "2026-07-29",
    aliases: [
      "Artifact",
      "compliance reports",
      "audit reports",
      "SOC reports",
    ],
    relatedTerms: [
      "compliance reports",
      "audit artifacts",
      "agreements",
      "attestations",
    ],
  },
];
