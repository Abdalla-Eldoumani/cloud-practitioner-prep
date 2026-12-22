import type { Run } from "@/lib/types";

const DOCS = "https://docs.aws.amazon.com/";
const KMS = `${DOCS}kms/latest/developerguide/`;
const VPC = `${DOCS}vpc/latest/userguide/`;
const WAF = `${DOCS}waf/latest/developerguide/`;

export const DAY_3: Run[] = [
  {
    slug: "locking-data",
    day: 3,
    domain: 2,
    title: "Locking data",
    promise: "choose between KMS, CloudHSM, Certificate Manager, and Secrets Manager",
    lesson: "data-protection-kms-acm",
    cards: [
      {
        title: "Locked on the shelf, locked on the road.",
        text: [
          "Encryption **at rest** protects data sitting on a disk or in a bucket. Encryption **in transit** protects it while it travels over a network.",
          "A question often gives you one of each and asks which is which.",
        ],
        source: `${DOCS}wellarchitected/latest/framework/sec09.html`,
        ask: "d2-enc-29",
      },
      {
        title: "KMS looks after the keys.",
        text: [
          "Encrypting is easy. Keeping the keys safe is the hard part, and **AWS KMS** does it for S3, EBS, RDS, and many others.",
          "S3 encrypts every new object on its own. For RDS you must say yes when you create the database.",
        ],
        source: `${KMS}overview.html`,
        ask: "d2-enc-12",
      },
      {
        title: "AWS's key, or your own.",
        text: [
          "An **AWS managed key** has no monthly fee and nothing to look after. AWS makes it and rotates it.",
          "A **customer managed key** has a monthly fee. You decide who uses it, whether it rotates, and when it is deleted.",
        ],
        source: `${KMS}concepts.html`,
        ask: "d2-enc-06",
      },
      {
        title: "CloudHSM is a safe of your own.",
        text: [
          "An HSM is a hardware box that guards keys. With **AWS CloudHSM** you get one nobody else uses, and the keys are in your hands.",
          "Pick it when a rule demands your own hardware. Otherwise use KMS.",
        ],
        source: `${DOCS}cloudhsm/latest/userguide/introduction.html`,
        ask: "d2-enc-26",
      },
      {
        title: "Certificate Manager keeps the padlock in the browser.",
        text: [
          "HTTPS needs a **TLS certificate**, and certificates expire. **AWS Certificate Manager** (ACM) issues them, renews them, and charges nothing for public ones.",
          "It installs them on load balancers and CloudFront. It won't install one on your own EC2 server.",
        ],
        source: `${DOCS}acm/latest/userguide/acm-services.html`,
        ask: "d2-enc-17",
      },
      {
        title: "Passwords don't belong in code.",
        text: ["When a question says **rotate automatically**, it means Secrets Manager."],
        rows: [
          ["Secrets Manager", "Keeps passwords and changes them on a schedule"],
          ["Parameter Store", "Keeps settings and secrets, with no automatic change"],
        ],
        source: `${DOCS}systems-manager/latest/userguide/systems-manager-parameter-store.html`,
        ask: "d2-enc-23",
      },
      {
        title: "Which lock?",
        text: [],
        rows: [
          ["KMS", "Encryption keys"],
          ["CloudHSM", "Keys in your own hardware"],
          ["Certificate Manager", "HTTPS certificates"],
          ["Secrets Manager", "Passwords that rotate"],
        ],
        source: `${DOCS}secretsmanager/latest/userguide/intro.html`,
        sort: {
          prompt: "Which service fits?",
          bins: ["KMS", "CloudHSM", "Certificate Manager", "Secrets Manager"],
          items: [
            { text: "The key that encrypts an S3 bucket", bin: 0, why: "KMS manages keys for AWS services." },
            { text: "A database password that changes every month", bin: 3, why: "It rotates secrets on a schedule." },
            { text: "HTTPS for a site behind a load balancer", bin: 2, why: "Certificates come from ACM." },
            { text: "A regulator wants key hardware nobody else shares", bin: 1, why: "CloudHSM hardware has one tenant: you." },
            { text: "An API token an app reads when it starts", bin: 3, why: "A secret, kept out of the code." },
            { text: "Choosing who may decrypt a disk", bin: 0, why: "The key's policy decides." },
          ],
        },
      },
    ],
    again: ["d2-enc-10", "d2-enc-14", "d2-enc-27"],
    test: ["d2-enc-05", "d2-enc-07", "d2-enc-34", "d2-enc-18", "d2-enc-20"],
  },
  {
    slug: "which-firewall",
    day: 3,
    domain: 2,
    title: "Which firewall?",
    promise: "choose between a security group, a network ACL, WAF, and Shield",
    lesson: "network-and-app-protection",
    cards: [
      {
        title: "A security group guards one server.",
        text: [
          "It has **allow** rules only. Anything you don't allow is blocked.",
          "It is **stateful**: let a request in and the reply goes out on its own.",
        ],
        source: `${VPC}vpc-security-groups.html`,
        ask: "d2-netsec-02",
      },
      {
        title: "A network ACL guards the whole subnet.",
        text: [
          "It can **allow and deny**. It reads its rules in number order and stops at the first match.",
          "It is **stateless**: replies need a rule of their own. It still protects a server that was started with the wrong security group.",
        ],
        source: `${VPC}vpc-network-acls.html`,
        ask: "d2-netsec-03",
      },
      {
        title: "One remembers, the other doesn't.",
        text: [],
        rows: [
          ["Security group", "One server, allow only, remembers"],
          ["Network ACL", "Whole subnet, allow and deny, forgets"],
        ],
        source: `${VPC}infrastructure-security.html`,
        sort: {
          prompt: "Which one is it?",
          bins: ["Security group", "Network ACL"],
          items: [
            { text: "Block one bad address from a whole subnet", bin: 1, why: "Only a network ACL can deny." },
            { text: "Replies go out without a rule", bin: 0, why: "It remembers the request." },
            { text: "Rules have numbers and run in order", bin: 1, why: "The first match decides." },
            { text: "Open port 443 on one web server", bin: 0, why: "It sits on the server." },
            { text: "Replies need their own rule", bin: 1, why: "It keeps no memory of the request." },
            { text: "It has no deny rules at all", bin: 0, why: "Allow rules only." },
          ],
        },
      },
      {
        title: "WAF reads the web request itself.",
        text: [
          "Some attacks hide inside an ordinary web request, such as **SQL injection** or **cross-site scripting**.",
          "**AWS WAF** looks inside each request and blocks the bad ones. It sits in front of CloudFront, load balancers, and API Gateway.",
        ],
        source: `${WAF}what-is-aws-waf.html`,
        ask: "d2-netsec-40",
      },
      {
        title: "Shield stands up to a flood.",
        text: [
          "A **DDoS attack** sends so much traffic that real visitors can't get in. **Shield Standard** protects every AWS customer for free.",
          "**Shield Advanced** costs extra and adds a response team and protection from the surprise bill.",
        ],
        source: "https://aws.amazon.com/shield/features/",
        ask: "d2-netsec-20",
      },
      {
        title: "Set the rules once for fifty accounts.",
        text: [
          "**AWS Firewall Manager** sets WAF, Shield, and other rules in one place, for every account in your organization.",
          "New accounts get them too, without anyone remembering to do it.",
        ],
        source: `${WAF}fms-chapter.html`,
        ask: "d2-netsec-30",
      },
    ],
    again: ["d2-netsec-08", "d2-netsec-25", "d2-netsec-05"],
    test: ["d2-netsec-06", "d2-netsec-12", "d2-netsec-22", "d2-netsec-31", "d2-netsec-37"],
  },
  {
    slug: "whos-watching",
    day: 3,
    domain: 2,
    title: "Who's watching",
    promise: "match GuardDuty, Inspector, Macie, Detective, and Security Hub to their jobs",
    lesson: "detect-investigate-respond",
    cards: [
      {
        title: "GuardDuty is the smoke alarm.",
        text: [
          "**Amazon GuardDuty** reads your logs all day for signs of an attack: a stolen key, a server mining coins, a strange sign-in.",
          "You switch it on and it watches. When something looks wrong it raises a **finding**.",
        ],
        source: `${DOCS}guardduty/latest/ug/what-is-guardduty.html`,
        ask: "d2-detect-10",
      },
      {
        title: "Inspector checks the locks before anyone tries them.",
        text: [
          "**Amazon Inspector** scans EC2 servers, container images, and Lambda functions for known holes, called **CVEs**.",
          "It also spots servers that can be reached from the network when they shouldn't be.",
        ],
        source: `${DOCS}inspector/latest/user/what-is-inspector.html`,
        ask: "d2-detect-09",
      },
      {
        title: "Macie looks for private data in S3.",
        text: [
          "Somewhere in ten thousand files is a spreadsheet of credit card numbers. **Amazon Macie** finds it, and tells you which buckets are open to outsiders.",
          "It works on S3 only.",
        ],
        source: `${DOCS}macie/latest/user/what-is-macie.html`,
        ask: "d2-detect-08",
      },
      {
        title: "Detective works out what happened.",
        text: [
          "The alarm went off. Now you need to know how it started and what it touched.",
          "**Amazon Detective** links the logs together and shows you the story in pictures, back to the **root cause**.",
        ],
        source: `${DOCS}detective/latest/userguide/what-is-detective.html`,
        ask: "d2-detect-11",
      },
      {
        title: "Security Hub puts every alert in one list.",
        text: [
          "Each of these tools raises its own findings. **AWS Security Hub** collects them, puts the worst first, and checks your setup against known standards.",
          "AWS also writes its name as Security Hub CSPM.",
        ],
        source: `${DOCS}securityhub/latest/userguide/what-is-securityhub.html`,
        ask: "d2-detect-19",
      },
      {
        title: "Four questions, four services.",
        text: [],
        rows: [
          ["GuardDuty", "Is someone attacking us?"],
          ["Inspector", "Where are we weak?"],
          ["Macie", "Is private data exposed?"],
          ["Detective", "How did it happen?"],
        ],
        source: `${DOCS}detective/latest/userguide/what-is-detective.html`,
        sort: {
          prompt: "Which one do you reach for?",
          bins: ["GuardDuty", "Inspector", "Macie", "Detective"],
          items: [
            { text: "A server starts mining cryptocurrency", bin: 0, why: "Suspicious activity, happening now." },
            { text: "A container image has a known hole", bin: 1, why: "It scans for weaknesses." },
            { text: "Passport numbers in an S3 bucket", bin: 2, why: "Private data in S3." },
            { text: "Tracing an alert back to the first stolen key", bin: 3, why: "Finding the root cause." },
            { text: "Someone signs in from an unusual place", bin: 0, why: "A possible attack, seen in the logs." },
            { text: "Which Lambda functions use a library with a known hole?", bin: 1, why: "Known weaknesses in software." },
            { text: "A timeline of what one user touched", bin: 3, why: "Investigation after the alert." },
          ],
        },
      },
    ],
    again: ["d2-detect-33", "d2-detect-12", "d2-detect-27"],
    test: ["d2-detect-13", "d2-detect-20", "d2-detect-04", "d2-detect-31", "d2-detect-17"],
  },
  {
    slug: "the-paper-trail",
    day: 3,
    domain: 2,
    title: "The paper trail",
    promise: "choose between CloudTrail, CloudWatch, Config, and X-Ray",
    lesson: "monitoring-cloudwatch-cloudtrail",
    cards: [
      {
        title: "CloudTrail: who did it?",
        text: [
          "**AWS CloudTrail** writes down the actions taken in your account: who did it, what they did, and when.",
          "When a question asks **who**, think CloudTrail.",
        ],
        source: `${DOCS}awscloudtrail/latest/userguide/cloudtrail-user-guide.html`,
        ask: "d3-integ-22",
      },
      {
        title: "It remembers 90 days unless you ask for more.",
        text: [
          "CloudTrail is on from the day you open the account, and its history goes back **90 days**.",
          "To keep more, create a **trail**, which saves the records to an S3 bucket.",
        ],
        source: `${DOCS}awscloudtrail/latest/userguide/cloudtrail-user-guide.html`,
        ask: "d2-gov-13",
      },
      {
        title: "CloudWatch: how is it running?",
        text: [
          "**Amazon CloudWatch** collects numbers such as CPU use, draws graphs, stores logs, and sets off **alarms**.",
          "An alarm can send you a message or start more servers.",
        ],
        source: `${DOCS}AmazonCloudWatch/latest/monitoring/WhatIsCloudWatch.html`,
        ask: "d3-integ-23",
      },
      {
        title: "Config: what did it look like?",
        text: [
          "**AWS Config** keeps a history of how each resource was set up, so you can look at last month's firewall rules.",
          "Give it **rules** and it flags anything that breaks them.",
        ],
        source: `${DOCS}config/latest/developerguide/WhatIsConfig.html`,
        ask: "d2-gov-09",
      },
      {
        title: "X-Ray follows one request.",
        text: [
          "A page is slow, and it passes through six services on the way.",
          "**AWS X-Ray** follows a single request from start to finish and shows which step is holding it up.",
        ],
        source: `${DOCS}xray/latest/devguide/aws-xray.html`,
        ask: "d3-integ-28",
      },
      {
        title: "Match the question to the record.",
        text: [],
        rows: [
          ["CloudTrail", "Who did what"],
          ["CloudWatch", "Numbers, logs, alarms"],
          ["Config", "How it was set up"],
          ["X-Ray", "Where a request gets stuck"],
        ],
        source: `${DOCS}config/latest/developerguide/WhatIsConfig.html`,
        sort: {
          prompt: "Where do you look?",
          bins: ["CloudTrail", "CloudWatch", "Config", "X-Ray"],
          items: [
            { text: "Who deleted the bucket?", bin: 0, why: "A person and an action." },
            { text: "CPU has been over 90 percent all morning", bin: 1, why: "A number over time." },
            { text: "What were the firewall rules in March?", bin: 2, why: "Past configuration." },
            { text: "Which step makes checkout slow?", bin: 3, why: "One request, step by step." },
            { text: "Send a message when errors spike", bin: 1, why: "An alarm on a number." },
            { text: "Flag every disk that isn't encrypted", bin: 2, why: "A rule about settings." },
            { text: "When was this user's access key created, and by whom?", bin: 0, why: "Creating a key is an action." },
          ],
        },
      },
    ],
    again: ["d2-gov-10", "d2-gov-08", "d3-integ-32"],
    test: ["d2-gov-14", "d3-integ-24", "d3-integ-35", "d2-gov-12", "d3-integ-18"],
  },
  {
    slug: "proof-for-the-auditor",
    day: 3,
    domain: 2,
    title: "Proof for the auditor",
    promise: "find AWS's audit reports, and know where AWS publishes security advice",
    lesson: "governance-and-compliance",
    cards: [
      {
        title: "Artifact hands you AWS's paperwork.",
        text: [
          "An auditor wants proof that AWS itself is safe. **AWS Artifact** lets you download AWS's audit reports, such as SOC and PCI, for free.",
          "You also accept agreements there, such as the **BAA** that health data needs, for one account or for the whole organization.",
        ],
        source: `${DOCS}artifact/latest/ug/what-is-aws-artifact.html`,
        ask: "d2-gov-01",
      },
      {
        title: "AWS's proof covers AWS, not you.",
        text: [
          "AWS proves that the cloud is safe. You prove that what you built on it is safe.",
          "The rules depend on the country and the industry. Health data, card payments, and government work each have their own.",
        ],
        source: "https://aws.amazon.com/compliance/",
        ask: "d2-gov-06",
      },
      {
        title: "AWS doesn't mark its own homework.",
        text: [
          "**Independent auditors** check AWS and write the reports.",
          "Names to recognize: **SOC**, **ISO 27001**, **PCI DSS** for card payments, and **HIPAA** for health data in the United States.",
        ],
        source: "https://aws.amazon.com/compliance/programs/",
        ask: "d2-gov-04",
      },
      {
        title: "Trusted Advisor walks round your account.",
        text: [
          "**AWS Trusted Advisor** checks your account in six areas: cost, performance, security, fault tolerance, service limits, and operational excellence.",
          "It can tell you a port is wide open or that root has no MFA.",
        ],
        source: `${DOCS}awssupport/latest/user/trusted-advisor-check-reference.html`,
        ask: "d4-supportmig-10",
      },
      {
        title: "Where AWS writes about security.",
        text: ["For a security product from another company, look in **AWS Marketplace**."],
        rows: [
          ["Security Blog", "News and how-to articles"],
          ["Security Center", "Starting point for security information"],
          ["Knowledge Center", "Answers to common questions"],
        ],
        source: `${DOCS}aws-certification/latest/cloud-practitioner-02/cloud-practitioner-02-domain2.html`,
        ask: "d2-gov-45",
      },
      {
        title: "What do you show the auditor?",
        text: [],
        rows: [
          ["Artifact", "AWS's own audit reports"],
          ["CloudTrail", "Who did what"],
          ["Config", "Settings over time"],
          ["Trusted Advisor", "Advice on your setup"],
        ],
        source: `${DOCS}artifact/latest/ug/what-is-aws-artifact.html`,
        sort: {
          prompt: "Where does it come from?",
          bins: ["Artifact", "CloudTrail", "Config", "Trusted Advisor"],
          items: [
            { text: "AWS's SOC 2 report", bin: 0, why: "AWS's documents live in Artifact." },
            { text: "Proof of who changed a policy", bin: 1, why: "Actions are in CloudTrail." },
            { text: "Whether every bucket followed the rule last year", bin: 2, why: "Config keeps settings over time." },
            { text: "A list of ports left open to the world", bin: 3, why: "It checks your account for risks." },
            { text: "The health data agreement with AWS", bin: 0, why: "Agreements are accepted in Artifact." },
            { text: "A warning that you are close to a limit", bin: 3, why: "Service limits are one of its checks." },
          ],
        },
      },
    ],
    again: ["d2-gov-07", "d2-gov-30", "d2-gov-43"],
    test: ["d2-gov-03", "d2-gov-05", "d2-gov-34", "d2-gov-35", "d2-gov-44"],
  },
];
