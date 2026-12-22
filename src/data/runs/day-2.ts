import type { Run } from "@/lib/types";

const DOCS = "https://docs.aws.amazon.com/";
const IAM = `${DOCS}IAM/latest/UserGuide/`;
const ORGS = `${DOCS}organizations/latest/userguide/`;
const SHARED = "https://aws.amazon.com/compliance/shared-responsibility-model/";

export const DAY_2: Run[] = [
  {
    slug: "who-fixes-what",
    day: 2,
    domain: 2,
    title: "Who fixes what",
    promise: "say which security jobs belong to AWS and which belong to you",
    lesson: "shared-responsibility-model",
    cards: [
      {
        title: "AWS guards the building. You guard what you put in it.",
        text: [
          "AWS looks after security **of** the cloud: the buildings, the hardware, the network, and the software that runs its services.",
          "You look after security **in** the cloud: your data, who can reach it, and how you set things up.",
        ],
        source: SHARED,
        ask: "d2-srm-02",
      },
      {
        title: "A broken disk is never your problem.",
        text: [
          "AWS owns the physical side: doors, guards, power, and disks, including destroying old ones safely. It also runs the **host** operating system under your servers.",
          "You get all of that from AWS, so the exam calls these **inherited controls**.",
        ],
        source: SHARED,
        ask: "d2-srm-06",
      },
      {
        title: "Two jobs never move to AWS.",
        text: [
          "Whatever service you use, you decide what to do with **your data** and who gets **access** to your account.",
          "If a bucket is open to the whole internet, somebody on your side opened it.",
        ],
        source: SHARED,
        ask: "d2-srm-31",
      },
      {
        title: "On EC2, the operating system is yours.",
        text: [
          "An EC2 instance is your computer on AWS's machine. You patch its operating system, called the **guest OS**, and everything you install on it.",
          "You also set its firewall, the **security group**.",
        ],
        source: `${DOCS}AWSEC2/latest/UserGuide/ec2-security.html`,
        ask: "d2-srm-04",
      },
      {
        title: "Sort the jobs.",
        text: [],
        rows: [
          ["AWS", "Buildings, hardware, host OS"],
          ["You", "Data, access, guest OS, settings"],
        ],
        source: SHARED,
        sort: {
          prompt: "Whose job is it?",
          bins: ["AWS", "You"],
          items: [
            { text: "Guarding the door of a data center", bin: 0, why: "Physical security belongs to AWS." },
            { text: "Deciding who can read a bucket", bin: 1, why: "Access settings are yours." },
            { text: "Patching Linux on your EC2 instance", bin: 1, why: "The guest OS is yours." },
            { text: "Replacing a dead network switch", bin: 0, why: "The hardware belongs to AWS." },
            { text: "Patching the host that runs your instance", bin: 0, why: "The host sits on AWS's side of the line." },
            { text: "Choosing which data to encrypt", bin: 1, why: "Your data, your decision." },
            { text: "Opening a port in a security group", bin: 1, why: "You set the firewall on your instances." },
          ],
        },
      },
      {
        title: "Three jobs are shared.",
        text: [
          "**Patching**, **configuration**, and **training** are shared controls. Each side does its own half.",
          "AWS patches its machines and you patch your guest OS. AWS trains its staff and you train yours.",
        ],
        source: SHARED,
        ask: "d2-srm-17",
      },
    ],
    again: ["d2-srm-07", "d2-srm-19", "d2-srm-14"],
    test: ["d2-srm-26", "d2-srm-30", "d2-srm-32", "d2-srm-16", "d2-srm-18"],
  },
  {
    slug: "the-line-moves",
    day: 2,
    domain: 2,
    title: "The line moves",
    promise: "say who patches what on EC2, RDS, Lambda, and S3",
    lesson: "shared-responsibility-model",
    cards: [
      {
        title: "The more AWS runs, the less you patch.",
        text: [
          "On EC2 you look after the operating system and everything above it. On a managed service, AWS takes over more of that.",
          "What never moves is your data: who can reach it, and whether it is encrypted on the way.",
        ],
        source: SHARED,
        ask: "d2-srm-28",
      },
      {
        title: "RDS: AWS patches the database too.",
        text: [
          "Run a database yourself on EC2 and you patch the operating system and the database software.",
          "Move it to **Amazon RDS** and AWS does both.",
        ],
        source: `${DOCS}AmazonRDS/latest/UserGuide/Welcome.html`,
        ask: "d2-srm-08",
      },
      {
        title: "RDS: you still choose who gets in.",
        text: [
          "AWS runs the database, but it can't know who should use it.",
          "You set which networks can connect, with a **security group**, and who can manage it, with **IAM**. The logins inside the database are yours as well.",
        ],
        source: `${DOCS}AmazonRDS/latest/UserGuide/UsingWithRDS.html`,
        ask: "d2-srm-09",
      },
      {
        title: "Lambda: only the code is yours.",
        text: [
          "With **AWS Lambda** there is no server to sign in to. AWS patches everything under your code.",
          "You keep two jobs: write safe code, and give it a **role** with only the permissions it needs.",
        ],
        source: SHARED,
        ask: "d2-srm-12",
      },
      {
        title: "S3: AWS runs the storage. You decide who reads it.",
        text: [
          "For **Amazon S3** and **DynamoDB**, AWS looks after the servers, the operating system, and the platform.",
          "You look after the data and its permissions. Both services encrypt what they store without being asked.",
        ],
        source: SHARED,
        ask: "d2-srm-13",
      },
      {
        title: "Same question, four services.",
        text: ["When a question asks who patches the operating system, find the service first."],
        rows: [
          ["EC2", "You patch the guest OS"],
          ["RDS, Lambda, S3", "AWS patches it"],
        ],
        source: SHARED,
        sort: {
          prompt: "Who does it?",
          bins: ["You", "AWS"],
          items: [
            { text: "Patching the operating system of an EC2 instance", bin: 0, why: "EC2 leaves the guest OS to you." },
            { text: "Patching the operating system under an RDS database", bin: 1, why: "RDS is managed." },
            { text: "Choosing who can run a Lambda function", bin: 0, why: "Permissions are always yours." },
            { text: "Looking after the servers that run Lambda", bin: 1, why: "You never see a server." },
            { text: "Updating a web server that was installed on EC2", bin: 0, why: "Whoever installs it updates it, and that was you." },
            { text: "Setting the security group in front of RDS", bin: 0, why: "You choose who can connect." },
            { text: "Replacing the disks that hold S3 objects", bin: 1, why: "Hardware is on AWS's side." },
          ],
        },
      },
    ],
    again: ["d2-srm-10", "d2-srm-11", "d2-srm-33"],
    test: ["d2-srm-23", "d2-srm-34", "d2-srm-36", "d2-srm-22", "d2-srm-05"],
  },
  {
    slug: "the-root-user",
    day: 2,
    domain: 2,
    title: "The root user",
    promise: "protect the root user and name the few jobs only it can do",
    lesson: "iam-fundamentals",
    cards: [
      {
        title: "The first sign-in can do anything.",
        text: [
          "The email and password you used to open the account belong to the **root user**. It has complete access to every service and resource in the account.",
          "It comes with the account. An administrator you create later is a different identity.",
        ],
        source: `${IAM}id_root-user.html`,
        ask: "d2-iam-01",
      },
      {
        title: "Lock it, then leave it alone.",
        text: [
          "Turn on **MFA** for the root user first. Then create another identity for daily work, with only the permissions it needs.",
          "Put the root sign-in away. Bring it out only for the few jobs nothing else can do.",
        ],
        source: `${IAM}root-user-best-practices.html`,
        ask: "d2-iam-03",
      },
      {
        title: "No access keys for root.",
        text: [
          "An **access key** is an ID and a secret that let a program sign in as you. With a root key, one leaked file hands over the whole account.",
          "A developer who needs the command line uses a less powerful identity.",
        ],
        source: `${IAM}root-user-best-practices.html`,
        ask: "d2-iam-04",
      },
      {
        title: "The short list only root can do.",
        text: [
          "**Close** a standalone account. Change its **email address** or **root password**. Give an administrator their permissions back after they removed their own by accident.",
          "Nearly everything else belongs to an ordinary identity.",
        ],
        source: `${IAM}id_root-user.html`,
        ask: "d2-iam-05",
      },
      {
        title: "Something you know, plus something you have.",
        text: [
          "**Multi-factor authentication** asks for a password and a second proof, such as a code from an app or a security key.",
          "AWS recommends **passkeys and security keys**, because a fake website can't trick them.",
        ],
        source: `${IAM}id_credentials_mfa.html`,
        ask: "d2-iamadv-20",
      },
      {
        title: "Root, or anyone with permission?",
        text: [],
        rows: [
          ["Root user", "The account itself: closing it, its email"],
          ["Others", "Daily work, even administration"],
        ],
        source: `${IAM}id_root-user.html`,
        sort: {
          prompt: "Does it need the root user?",
          bins: ["Root user", "Others can do it"],
          items: [
            { text: "Closing a standalone account", bin: 0, why: "Only root can close it." },
            { text: "Launching an EC2 instance", bin: 1, why: "Any identity with permission can." },
            { text: "Changing the account's email address", bin: 0, why: "That address belongs to the root user." },
            { text: "Creating an IAM user", bin: 1, why: "An administrator can do it." },
            { text: "Giving the only administrator their access back", bin: 0, why: "Nobody else is left who can." },
            { text: "Reading a file in S3", bin: 1, why: "Daily work never needs root." },
          ],
        },
      },
    ],
    again: ["d2-iam-02", "d2-iam-10", "d2-iamadv-18"],
    test: ["d2-iam-06", "d2-iamadv-19", "d2-iamadv-39", "d2-iam-bestpractice-multi-01", "d2-iamadv-22"],
  },
  {
    slug: "users-groups-and-roles",
    day: 2,
    domain: 2,
    title: "Users, groups, and roles",
    promise: "choose between a user, a group, and a role",
    lesson: "iam-fundamentals",
    cards: [
      {
        title: "Who are you, and what may you do?",
        text: [
          "**IAM** asks two things about every request. Are you who you say you are? That is **authentication**. Are you allowed to do this? That is **authorization**.",
          "IAM itself is free.",
        ],
        source: `${IAM}introduction.html`,
        ask: "d2-iam-35",
      },
      {
        title: "A new user can do nothing.",
        text: [
          "An **IAM user** is one person or one program, with its own password or access keys.",
          "It starts with no permissions at all. Until you grant some, every request is refused.",
        ],
        source: `${IAM}id_users.html`,
        ask: "d2-iam-09",
      },
      {
        title: "Give permissions to the job, not the person.",
        text: [
          "Put users in a **group**, such as Developers, and attach the permissions to the group. Everyone in it gets them.",
          "New hire? Add them. Changed teams? Move them. A group holds users, never other groups.",
        ],
        source: `${IAM}id_groups.html`,
        ask: "d2-iam-14",
      },
      {
        title: "A role is a badge you borrow.",
        text: [
          "A **role** has permissions but no password and no owner. Someone you trust puts it on for a while and gets **temporary** credentials.",
          "A user is permanent. A role is borrowed.",
        ],
        source: `${IAM}id_roles.html`,
        ask: "d2-iamadv-36",
      },
      {
        title: "Never leave keys on a server.",
        text: [
          "An app on EC2 needs to read from S3. Saving access keys on the server is how keys leak.",
          "Attach a **role** to the instance. AWS hands the app short-lived credentials and keeps renewing them.",
        ],
        source: `${IAM}id_roles_use_switch-role-ec2.html`,
        ask: "d2-iamadv-02",
      },
      {
        title: "Visit another account with a role.",
        text: [
          "Developers in one account need something in another. Don't make new users for them there.",
          "The other account creates a **role** they are allowed to put on. That is **cross-account access**.",
        ],
        source: `${IAM}id_roles.html`,
        ask: "d2-iamadv-05",
      },
      {
        title: "User, group, or role?",
        text: [],
        rows: [
          ["User", "One person or program, permanent"],
          ["Group", "Many users, one set of permissions"],
          ["Role", "Borrowed, temporary"],
        ],
        source: `${IAM}id_roles.html`,
        sort: {
          prompt: "What fits?",
          bins: ["User", "Group", "Role"],
          items: [
            { text: "Ten analysts who all need the same access", bin: 1, why: "Set it once, on the group." },
            { text: "An app on EC2 that reads from S3", bin: 2, why: "Temporary credentials, nothing stored." },
            { text: "One old program that can't use a role", bin: 0, why: "It needs long-term keys of its own." },
            { text: "A developer from another of your accounts", bin: 2, why: "Cross-account access uses a role." },
            { text: "A person moving from support to engineering", bin: 1, why: "Change the group, not the permissions." },
            { text: "A Lambda function writing to a table", bin: 2, why: "AWS services act through roles." },
          ],
        },
      },
    ],
    again: ["d2-iam-16", "d2-iam-17", "d2-iamadv-04"],
    test: ["d2-iamadv-08", "d2-iamadv-37", "d2-iam-33", "d2-iam-08", "d2-iamadv-32"],
  },
  {
    slug: "reading-a-policy",
    day: 2,
    domain: 2,
    title: "Reading a policy",
    promise: "work out whether a request is allowed",
    lesson: "iam-fundamentals",
    cards: [
      {
        title: "Give only what the job needs.",
        text: [
          "**Least privilege** means starting with almost nothing and adding a permission when someone needs it.",
          "If a password is stolen, the thief gets only what that person could do.",
        ],
        source: `${IAM}access_policies.html`,
        ask: "d2-iam-28",
      },
      {
        title: "A policy is a small form.",
        text: ["A **policy** is a JSON document. Each statement fills in these blanks."],
        rows: [
          ["Effect", "Allow or Deny"],
          ["Action", "What, such as reading an object"],
          ["Resource", "Which thing it applies to"],
        ],
        source: `${IAM}access_policies.html`,
        ask: "d2-iam-20",
      },
      {
        title: "No beats yes.",
        text: [
          "Every request starts as **no**. A policy has to say **Allow** before it goes through.",
          "If any policy says **Deny**, the answer is no, however many others say yes.",
        ],
        source: `${IAM}reference_policies_evaluation-logic_policy-eval-denyallow.html`,
        ask: "d2-iam-24",
      },
      {
        title: "Allowed or not?",
        text: ["Start at no. Look for an Allow. Then look for a Deny."],
        source: `${IAM}reference_policies_evaluation-logic_policy-eval-denyallow.html`,
        sort: {
          prompt: "What happens to the request?",
          bins: ["Allowed", "Denied"],
          items: [
            { text: "One policy allows it and nothing denies it", bin: 0, why: "One Allow is enough when nothing denies it." },
            { text: "No policy mentions it", bin: 1, why: "The default is no." },
            { text: "Two policies allow it and one denies it", bin: 1, why: "A Deny always wins." },
            { text: "The group allows it and the user has nothing else", bin: 0, why: "The user gets the group's permissions." },
            { text: "The user is new and has no policies", bin: 1, why: "Nothing says yes." },
            { text: "The user's policy allows it, the bucket's policy denies it", bin: 1, why: "A Deny counts wherever it is written." },
          ],
        },
      },
      {
        title: "Pinned to a person, or pinned to a thing.",
        text: [
          "An **identity-based** policy is attached to a user, group, or role.",
          "A **resource-based** policy is attached to the thing itself, such as an S3 bucket. It has a line called **Principal** that names who may use it.",
        ],
        source: `${IAM}access_policies_identity-vs-resource.html`,
        ask: "d2-iam-30",
      },
      {
        title: "Ready-made, or cut to fit.",
        text: [
          "**AWS managed policies** are written by AWS for common jobs. They are quick to use and often allow more than you need.",
          "**Customer managed policies** are written by you, so they can be as narrow as the job.",
        ],
        source: `${IAM}access_policies_managed-vs-inline.html`,
        ask: "d2-iam-37",
      },
      {
        title: "Passwords and keys need rules too.",
        text: [
          "A **password policy** sets the length and characters for IAM users' passwords. It doesn't cover the root user.",
          "**Access keys** are for programs and last until deleted. Prefer roles. If you must have keys, replace them when needed and delete unused ones.",
        ],
        source: `${IAM}id_credentials_passwords_account-policy.html`,
        ask: "d2-iamadv-26",
      },
    ],
    again: ["d2-iam-25", "d2-iam-26", "d2-iamadv-24"],
    test: ["d2-iam-21", "d2-iam-32", "d2-iam-31", "d2-iamadv-28", "d2-iamadv-40"],
  },
  {
    slug: "signing-in-without-an-iam-user",
    day: 2,
    domain: 2,
    title: "Signing in without an IAM user",
    promise: "pick the right sign-in for staff, customers, and Windows servers",
    lesson: "iam-fundamentals",
    cards: [
      {
        title: "One sign-in for staff, every account.",
        text: [
          "**AWS IAM Identity Center** gives your employees one sign-in for all of your AWS accounts and for other apps they use at work.",
          "It used to be called AWS Single Sign-On, and older notes still say so.",
        ],
        source: `${DOCS}singlesignon/latest/userguide/what-is.html`,
        ask: "d2-iamadv-11",
      },
      {
        title: "People on one side, accounts on the other.",
        text: [
          "Your staff list can live in Identity Center itself, in **Active Directory**, or in another sign-in system you already run.",
          "A **permission set** says what someone may do. Write it once and use it in many accounts.",
        ],
        source: `${DOCS}singlesignon/latest/userguide/manage-your-identity-source.html`,
        ask: "d2-iamadv-12",
      },
      {
        title: "Use the login you already have.",
        text: [
          "**Federation** means AWS trusts a sign-in system you already run. Staff use their work login and AWS lends them a role.",
          "Company logins use **SAML**. Google and Facebook logins use **OpenID Connect**.",
        ],
        source: `${IAM}id_credentials_temp.html`,
        ask: "d2-iamadv-15",
      },
      {
        title: "Cognito is for your app's users.",
        text: [
          "**Amazon Cognito** handles sign-up and sign-in for the people who use your app, including logins through Google or Facebook.",
          "Staff go to Identity Center. Customers go to Cognito.",
        ],
        source: `${DOCS}cognito/latest/developerguide/what-is-amazon-cognito.html`,
        ask: "d2-iamadv-17",
      },
      {
        title: "Still on Microsoft Active Directory?",
        text: [
          "Many offices keep their users in **Microsoft Active Directory**.",
          "**AWS Directory Service** runs it for you on AWS, so Windows servers and staff sign-ins keep working as before.",
        ],
        source: `${DOCS}directoryservice/latest/admin-guide/what_is.html`,
        ask: "d2-gov-42",
      },
      {
        title: "Passes that expire.",
        text: [
          "Roles and federation hand out **temporary credentials**, issued by **AWS STS**. They last from minutes to hours and then stop working.",
          "An access key works until someone remembers to delete it.",
        ],
        source: `${IAM}id_credentials_temp.html`,
        ask: "d2-iamadv-07",
      },
      {
        title: "Who is signing in?",
        text: [],
        rows: [
          ["Identity Center", "Your staff, many accounts"],
          ["Cognito", "Your app's customers"],
          ["Directory Service", "Microsoft Active Directory"],
        ],
        source: `${DOCS}singlesignon/latest/userguide/what-is.html`,
        sort: {
          prompt: "Which service fits?",
          bins: ["Identity Center", "Cognito", "Directory Service"],
          items: [
            { text: "Shoppers creating an account in your app", bin: 1, why: "They are customers, not staff." },
            { text: "Engineers who work in twelve AWS accounts", bin: 0, why: "One sign-in for staff, across accounts." },
            { text: "Windows servers that join a domain", bin: 2, why: "They need Active Directory." },
            { text: "Players signing in to a game with Google", bin: 1, why: "Social logins for an app." },
            { text: "Moving an office's Active Directory to AWS", bin: 2, why: "Directory Service runs it for you." },
            { text: "Staff opening AWS and their work apps with one login", bin: 0, why: "It covers work apps too." },
          ],
        },
      },
    ],
    again: ["d2-iamadv-16", "d2-iamadv-14", "d2-iamadv-09"],
    test: ["d2-iamadv-13", "d2-iamadv-34", "d2-iamadv-35", "d2-iamadv-38", "d2-iamadv-06"],
  },
  {
    slug: "many-accounts-one-company",
    day: 2,
    domain: 2,
    title: "Many accounts, one company",
    promise: "say what Organizations, SCPs, and Control Tower each do",
    lesson: "governance-and-compliance",
    cards: [
      {
        title: "An account is a wall.",
        text: [
          "The strongest way to keep two things apart on AWS is to put them in **different accounts**. Costs, permissions, and mistakes stay on their own side.",
          "So companies run many, such as one for testing and one for production.",
        ],
        source: `${ORGS}orgs_introduction.html`,
        ask: "d2-gov-28",
      },
      {
        title: "Organizations ties the accounts together.",
        text: [
          "**AWS Organizations** puts all your accounts under one roof, with one bill. You sort them into **organizational units**, or OUs.",
          "Set a rule on an OU and every account in it follows.",
        ],
        source: `${ORGS}orgs_introduction.html`,
        ask: "d2-gov-18",
      },
      {
        title: "An SCP is a ceiling, not a gift.",
        text: [
          "A **service control policy** sets the most that accounts can ever do. It grants nothing.",
          "People still need an IAM policy that says Allow.",
        ],
        source: `${ORGS}orgs_manage_policies_scps.html`,
        ask: "d2-gov-20",
      },
      {
        title: "Even the administrator can't get past it.",
        text: [
          "Use an SCP to forbid things for good, such as switching off audit logs or using a Region you never approved.",
          "It binds every member account, but not the **management account** at the top.",
        ],
        source: `${ORGS}orgs_manage_policies_scps.html`,
        ask: "d2-gov-36",
      },
      {
        title: "Control Tower builds it for you.",
        text: [
          "**AWS Control Tower** sets up a safe home for many accounts, called a **landing zone**.",
          "It keeps watch with rules called **controls**, or guardrails. Underneath, it uses Organizations, Service Catalog, and IAM Identity Center.",
        ],
        source: `${DOCS}controltower/latest/userguide/what-is-control-tower.html`,
        ask: "d2-gov-24",
      },
      {
        title: "Three small helpers.",
        text: [],
        rows: [
          ["Resource Access Manager", "Share one thing with other accounts"],
          ["Service Catalog", "A menu of approved setups"],
          ["Service Quotas", "See and raise account limits"],
        ],
        source: `${DOCS}ram/latest/userguide/what-is.html`,
        sort: {
          prompt: "Which helper?",
          bins: ["Resource Access Manager", "Service Catalog", "Service Quotas"],
          items: [
            { text: "Three accounts use the same subnets", bin: 0, why: "One copy, shared." },
            { text: "Staff launch only what IT has approved", bin: 1, why: "They pick from a menu." },
            { text: "You can't start any more servers", bin: 2, why: "You have reached a limit." },
            { text: "One account lends its Transit Gateway to another", bin: 0, why: "Shared, not copied." },
            { text: "A database staff can launch with the right settings", bin: 1, why: "IT built it, staff launch it." },
            { text: "Asking AWS for room to run more", bin: 2, why: "Raising a limit is a quota request." },
          ],
        },
      },
    ],
    again: ["d2-gov-22", "d2-gov-26", "d2-gov-40"],
    test: ["d2-gov-19", "d2-gov-21", "d2-gov-25", "d2-gov-27", "d2-gov-41"],
  },
];
