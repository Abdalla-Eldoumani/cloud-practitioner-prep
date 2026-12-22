import type { Run } from "@/lib/types";

const DOCS = "https://docs.aws.amazon.com/";
const AWS = "https://aws.amazon.com/";
const EC2 = `${DOCS}AWSEC2/latest/UserGuide/`;
const CUR = `${DOCS}cur/latest/userguide/`;
const COST = `${DOCS}cost-management/latest/userguide/`;
const STRATEGIES = `${DOCS}prescriptive-guidance/latest/large-migration-guide/migration-strategies.html`;
const EXAM_DOMAIN_4 = `${DOCS}aws-certification/latest/cloud-practitioner-02/cloud-practitioner-02-domain4.html`;

export const DAY_6: Run[] = [
  {
    slug: "how-the-bill-works",
    day: 6,
    domain: 4,
    title: "How the bill works",
    promise: "say what AWS charges for, what it doesn't, and what a new account gets free",
    lesson: "pricing-models",
    cards: [
      {
        title: "Three ideas behind every price.",
        text: [],
        rows: [
          ["Pay as you go", "Stop using it and you stop paying"],
          ["Save when you commit", "Promise a year or three, pay less"],
          ["Pay less by using more", "The price per gigabyte drops as you grow"],
        ],
        source: `${AWS}pricing/`,
        ask: "d4-pricing-01",
      },
      {
        title: "Three things fill the bill.",
        text: ["Most of what you pay is for running, keeping, and sending."],
        rows: [
          ["Compute", "The time your servers and functions run"],
          ["Storage", "The gigabytes you keep each month"],
          ["Data out", "What you send to the internet"],
        ],
        source: `${AWS}pricing/`,
        ask: "d4-pricing-25",
      },
      {
        title: "In is free. Out costs money.",
        text: [
          "Upload to AWS from the internet and the transfer is free. When your customers download, you pay for the transfer.",
          "In a question, look at which way the data is moving.",
        ],
        source: `${AWS}ec2/pricing/on-demand/`,
        ask: "d4-pricing-03",
      },
      {
        title: "What a new account gets.",
        text: ["The old offer of twelve free months ended on July 15, 2025."],
        rows: [
          ["Credits", "Up to 200 US dollars"],
          ["Free plan", "Six months, or until the credits run out"],
          ["Always Free", "Some services, up to a monthly limit, with no end date"],
        ],
        source: `${AWS}free/free-tier-faqs/`,
        ask: "d4-pricing-20",
      },
      {
        title: "Free, or on the bill?",
        text: ["AWS charges for the things that run, not for the tools that organize them."],
        source: `${AWS}pricing/`,
        sort: {
          prompt: "Does it cost money?",
          bins: ["Free", "Costs money"],
          items: [
            { text: "Uploading holiday photos to S3 from home", bin: 0, why: "Transfer in is free. Keeping them is not." },
            { text: "Customers downloading a video", bin: 1, why: "Data going out." },
            { text: "The disk of a stopped server", bin: 1, why: "The disk is still there." },
            { text: "Creating users and roles in IAM", bin: 0, why: "IAM has no charge." },
            { text: "Auto Scaling itself", bin: 0, why: "You pay for the servers it starts." },
            { text: "A server nobody is using, still running", bin: 1, why: "It is billed while it runs." },
            { text: "One bill for all your accounts", bin: 0, why: "Consolidated billing has no fee." },
          ],
        },
      },
    ],
    again: ["d4-pricing-04", "d4-pricing-21", "d1-econ-24"],
    test: ["d4-pricing-02", "d4-pricing-05", "d4-pricing-19", "d4-pricing-22", "d4-pricing-26"],
  },
  {
    slug: "ways-to-pay-for-ec2",
    day: 6,
    domain: 4,
    title: "Ways to pay for EC2",
    promise: "read a scenario and pick the cheapest option that fits",
    lesson: "pricing-models",
    cards: [
      {
        title: "On-Demand: no promises.",
        text: [
          "You pay for the seconds your server runs and can stop whenever you like. It is the full price.",
          "Right for something **new**, **short**, or **hard to predict** that must not be interrupted.",
        ],
        source: `${EC2}instance-purchasing-options.html`,
        ask: "d4-pricing-06",
      },
      {
        title: "Savings Plans: promise an amount of money.",
        text: ["You promise to spend so many dollars an hour for one or three years, and the price drops."],
        rows: [
          ["Compute", "Any family and Region, plus Fargate and Lambda"],
          ["EC2 Instance", "One family in one Region, bigger discount"],
        ],
        source: `${DOCS}savingsplans/latest/userguide/plan-types.html`,
        ask: "d4-pricing-10",
      },
      {
        title: "Reserved Instances: promise a type of server.",
        text: ["One or three years again. It is a discount on your bill, not a separate machine."],
        rows: [
          ["Standard", "Bigger discount, can't be exchanged"],
          ["Convertible", "Smaller discount, can be exchanged"],
        ],
        source: `${EC2}reserved-instances-types.html`,
        ask: "d4-pricing-14",
      },
      {
        title: "Spot: very cheap, and it can be taken back.",
        text: [
          "You rent spare servers for up to 90 percent less. When AWS needs them back, you get **two minutes** of warning.",
          "Fine for work that can stop and start again. Wrong for a database.",
        ],
        source: `${EC2}using-spot-instances.html`,
        ask: "d4-pricing-08",
      },
      {
        title: "Dedicated: hardware nobody shares.",
        text: [],
        rows: [
          ["Dedicated Instance", "No other customer on the machine. Billed per server."],
          ["Dedicated Host", "The whole machine, billed as one. You see its sockets and cores, for licenses that count them."],
        ],
        source: `${EC2}dedicated-hosts-overview.html`,
        ask: "d3-ec2-21",
      },
      {
        title: "Capacity Reservation: a seat kept for you.",
        text: [
          "It makes sure a server is there when you need it, in **one Availability Zone**, for as long as you like.",
          "It brings no discount. You pay for the seat whether you sit in it or not.",
        ],
        source: `${EC2}ec2-capacity-reservations.html`,
        ask: "d4-pricing-29",
      },
      {
        title: "Which one is cheapest and still safe?",
        text: ["Two questions settle it. Can it be interrupted? Will it run for a year or more?"],
        source: `${EC2}instance-purchasing-options.html`,
        sort: {
          prompt: "How should they pay?",
          bins: ["On-Demand", "Savings Plan", "Spot", "Dedicated Host"],
          items: [
            { text: "A test that may last two days or two weeks", bin: 0, why: "Short and hard to predict." },
            { text: "A shop that runs all day, every day, for years", bin: 1, why: "Steady use earns the discount." },
            { text: "Rendering frames, and any of them can be done again", bin: 2, why: "Interruptions don't hurt." },
            { text: "A license priced by the processor socket", bin: 3, why: "You have to see the sockets." },
            { text: "Next year's steady use, partly on Lambda", bin: 1, why: "A Compute Savings Plan covers Lambda." },
            { text: "A surprise rush that must not be cut off", bin: 0, why: "Spot could be taken away." },
          ],
        },
      },
    ],
    again: ["d4-pricing-09", "d4-pricing-16", "d4-pricing-15"],
    test: ["d3-ec2-33", "d3-ec2-39", "d3-ec2-28", "d4-pricing-12", "d3-ec2-20"],
  },
  {
    slug: "watching-the-money",
    day: 6,
    domain: 4,
    title: "Watching the money",
    promise: "choose the right tool for a cost question, and explain one bill for many accounts",
    lesson: "cost-management-tools",
    cards: [
      {
        title: "Before you build: Pricing Calculator.",
        text: [
          "Nothing is running yet and someone asks what it will cost.",
          "The **AWS Pricing Calculator** adds up an estimate for the services you plan to use. It is free, and you can share it with a link.",
        ],
        source: `${DOCS}pricing-calculator/latest/userguide/what-is-pricing-calculator.html`,
        ask: "d4-pricing-17",
      },
      {
        title: "After you spend: Cost Explorer.",
        text: [
          "**AWS Cost Explorer** draws charts of what you have already spent, by service, account, or tag.",
          "It also **forecasts** the coming months from your own past use.",
        ],
        source: `${COST}ce-what-is.html`,
        ask: "d4-costtools-14",
      },
      {
        title: "Before it's too late: Budgets.",
        text: [
          "Set an amount in **AWS Budgets** and it writes to you when you pass it, or when it looks like you will.",
          "It can also warn you when you aren't using the Savings Plan you paid for.",
        ],
        source: `${COST}budgets-managing-costs.html`,
        ask: "d4-costtools-08",
      },
      {
        title: "Every line of the bill: Cost and Usage Reports.",
        text: [
          "**AWS Cost and Usage Reports** is the most detailed billing data there is, line by line.",
          "It arrives as files in an S3 bucket you own, ready for Athena or Redshift.",
        ],
        source: `${CUR}what-is-cur.html`,
        ask: "d4-costtools-18",
      },
      {
        title: "Tags say who spent it.",
        text: [
          "A **tag** is a label on a resource, such as team = design. Switch it on as a **cost allocation tag** and the bill can be split by team.",
          "You write some tags. AWS writes others itself.",
        ],
        source: `${DOCS}awsaccountbilling/latest/aboutv2/cost-alloc-tags.html`,
        ask: "d4-costtools-26",
      },
      {
        title: "Many accounts, one bill.",
        text: [
          "With AWS Organizations, the **management account** pays for everyone. This is **consolidated billing**, and it is free.",
          "Usage is added up, so you reach lower prices sooner. Unused Savings Plans and Reserved Instances are shared.",
        ],
        source: `${DOCS}awsaccountbilling/latest/aboutv2/consolidated-billing.html`,
        ask: "d4-costtools-03",
      },
      {
        title: "Which cost tool?",
        text: ["Future, past, warning, or detail. The question always points at one of them."],
        source: `${COST}what-is-costmanagement.html`,
        sort: {
          prompt: "Which tool fits?",
          bins: ["Pricing Calculator", "Cost Explorer", "Budgets", "Cost and Usage Reports"],
          items: [
            { text: "What would three servers cost next month?", bin: 0, why: "Nothing exists yet." },
            { text: "Email me before we go over 500 dollars", bin: 2, why: "A warning." },
            { text: "A chart of last quarter, split by service", bin: 1, why: "Looking back." },
            { text: "Every line of the bill, loaded into our own database", bin: 3, why: "The full detail." },
            { text: "What will we probably spend in March?", bin: 1, why: "It forecasts from past use." },
            { text: "Compare two designs before building either", bin: 0, why: "An estimate for a plan." },
            { text: "Tell me when we stop using our Savings Plan", bin: 2, why: "Budgets can watch that too." },
          ],
        },
      },
    ],
    again: ["d4-costtools-22", "d4-costtools-05", "d4-costtools-12"],
    test: ["d4-costtools-09", "d4-costtools-19", "d4-costtools-21", "d4-costtools-27", "d4-costtools-04"],
  },
  {
    slug: "which-support-plan",
    day: 6,
    domain: 4,
    title: "Which support plan?",
    promise: "pick the cheapest support plan that does what the question asks",
    lesson: "support-plans",
    cards: [
      {
        title: "Basic: free, and no engineers.",
        text: [
          "Every account has **Basic Support**. It helps with your account, your bill, and raising limits.",
          "It does not let you open a technical case. For that you need a paid plan.",
        ],
        source: `${AWS}premiumsupport/plans/`,
        ask: "d4-supportmig-02",
      },
      {
        title: "Business Support+: the cheapest way to reach an engineer.",
        text: [
          "Phone, web, and chat, day and night. An answer in **under 30 minutes** when a critical system is down. Every Trusted Advisor check.",
          "The old Developer and Business plans moved here.",
        ],
        source: `${AWS}premiumsupport/plans/`,
        ask: "d4-supportmig-03",
      },
      {
        title: "Enterprise: someone at AWS who knows you.",
        text: [
          "**Enterprise Support** adds a **Technical Account Manager**, a person at AWS who knows your setup.",
          "When a critical system is down, the answer comes within **15 minutes**.",
        ],
        source: `${AWS}premiumsupport/plans/`,
        ask: "d4-supportmig-05",
      },
      {
        title: "Unified Operations: AWS keeps watch with you.",
        text: [
          "For systems that can't stop. AWS watches them day and night, and an incident engineer answers within **5 minutes**.",
          "You get a Technical Account Manager here too.",
        ],
        source: `${AWS}premiumsupport/plans/`,
        ask: "d4-supportmig-04",
      },
      {
        title: "How fast does AWS answer?",
        text: ["When a critical system is down, it depends on the plan: 30, 15, or 5 minutes."],
        rows: [
          ["General question", "24 hours"],
          ["System impaired", "12 hours"],
          ["Production impaired", "4 hours"],
          ["Production down", "1 hour"],
        ],
        source: `${AWS}premiumsupport/plans/`,
        ask: "d4-supportmig-07",
      },
      {
        title: "Is it us, or is it AWS?",
        text: [
          "The **AWS Health Dashboard** shows problems and planned changes that touch **your account**. It is free for everyone.",
          "To feed it into your own tools you need the Health **API**, which comes with Business Support+ and up.",
        ],
        source: `${DOCS}health/latest/ug/what-is-aws-health.html`,
        ask: "d3-integ-26",
      },
      {
        title: "Listen for the giveaway.",
        text: ["The right answer is the cheapest plan that covers every need in the question."],
        source: `${AWS}premiumsupport/plans/`,
        sort: {
          prompt: "Which plan is enough?",
          bins: ["Basic", "Business Support+", "Enterprise", "Unified Operations"],
          items: [
            { text: "A question about last month's bill", bin: 0, why: "Billing help is free." },
            { text: "Phone an engineer at 3 a.m.", bin: 1, why: "The first plan with engineers." },
            { text: "A named contact at AWS", bin: 2, why: "The Technical Account Manager." },
            { text: "An answer in five minutes when everything is down", bin: 3, why: "Only the top plan promises that." },
            { text: "All the Trusted Advisor checks", bin: 1, why: "They start here." },
            { text: "Asking for a higher limit", bin: 0, why: "Every customer can." },
          ],
        },
      },
    ],
    again: ["d4-supportmig-06", "d3-integ-27", "d4-supportmig-09"],
    test: ["d4-res-11", "d4-supportmig-08", "d4-support-business-01", "d4-supportmig-33", "d4-supportmig-12"],
  },
  {
    slug: "where-to-get-help",
    day: 6,
    domain: 4,
    title: "Where to get help",
    promise: "send every kind of problem to the right place",
    lesson: "support-plans",
    cards: [
      {
        title: "Places to read.",
        text: [],
        rows: [
          ["Knowledge Center", "Answers to common questions, by AWS"],
          ["re:Post", "Ask the community"],
          ["Prescriptive Guidance", "Detailed patterns for big changes"],
          ["Whitepapers", "How to design things well"],
        ],
        source: `${AWS}prescriptive-guidance/`,
        ask: "d4-res-03",
      },
      {
        title: "Where would you look?",
        text: ["To open a case with AWS and follow it, go to the **Support Center** in the console."],
        source: EXAM_DOMAIN_4,
        sort: {
          prompt: "Where do you go?",
          bins: ["Knowledge Center", "re:Post", "Prescriptive Guidance", "Support Center"],
          items: [
            { text: "A common error, and an answer from AWS", bin: 0, why: "AWS writes these." },
            { text: "Asking other AWS users what they did", bin: 1, why: "The community answers." },
            { text: "A pattern for moving off a mainframe", bin: 2, why: "Guides for big projects." },
            { text: "Checking on the case you opened yesterday", bin: 3, why: "Cases live there." },
            { text: "Posting your own question for free", bin: 1, why: "Anyone can ask." },
            { text: "Step-by-step strategy for a migration", bin: 2, why: "Written by AWS experts." },
          ],
        },
      },
      {
        title: "People at AWS.",
        text: ["Architects advise you. Professional Services does the work with you."],
        rows: [
          ["Solutions architect", "Talks through your design"],
          ["Professional Services", "A team you pay for a big project"],
        ],
        source: `${AWS}professional-services/`,
        ask: "d4-res-02",
      },
      {
        title: "People who aren't AWS.",
        text: ["The **AWS Partner Network** is the list of them. Partners get training, events, and volume discounts."],
        rows: [
          ["System integrator", "Designs and builds it for you"],
          ["Software vendor (ISV)", "Sells software that works with AWS"],
        ],
        source: `${AWS}partners/`,
        ask: "d4-res-08",
      },
      {
        title: "Software on your AWS bill.",
        text: [
          "**AWS Marketplace** sells software from other companies, and the cost lands on your AWS bill.",
          "You can also see what was bought in every account and decide what staff may buy.",
        ],
        source: `${DOCS}marketplace/latest/buyerguide/what-is-marketplace.html`,
        ask: "d4-supportmig-15",
      },
      {
        title: "Being attacked from an AWS address?",
        text: [
          "Spam, scans, or an attack that comes **from** AWS goes to the **AWS Trust and Safety** team.",
          "It isn't a support case. The person sending it is breaking AWS's rules.",
        ],
        source: EXAM_DOMAIN_4,
        ask: "d4-res-01",
      },
    ],
    again: ["d4-res-04", "d4-supportmig-14", "d4-res-05"],
    test: ["d4-res-07", "d4-res-10", "d4-supportmig-19", "d4-res-09", "d4-res-06"],
  },
  {
    slug: "planning-a-move",
    day: 6,
    domain: 1,
    title: "Planning a move",
    promise: "name the six perspectives and tell the seven Rs apart",
    lesson: "migration-and-the-caf",
    cards: [
      {
        title: "Six points of view on one move.",
        text: ["The **AWS Cloud Adoption Framework** splits the work of moving into six **perspectives**."],
        rows: [
          ["Business", "Is the money well spent?"],
          ["People", "Skills, roles, culture"],
          ["Governance", "Risk, rules, oversight"],
          ["Platform", "Building it"],
          ["Security", "Protecting it"],
          ["Operations", "Running it"],
        ],
        source: `${DOCS}whitepapers/latest/overview-aws-cloud-adoption-framework/foundational-capabilities.html`,
        ask: "d4-supportmig-22",
      },
      {
        title: "Whose worry is it?",
        text: ["Picture the person asking: a trainer, a risk officer, an engineer building, or an engineer on call."],
        source: `${DOCS}whitepapers/latest/overview-aws-cloud-adoption-framework/foundational-capabilities.html`,
        sort: {
          prompt: "Which perspective?",
          bins: ["People", "Governance", "Platform", "Operations"],
          items: [
            { text: "Half the team has never used the cloud", bin: 0, why: "Skills." },
            { text: "Who signs off on the risk?", bin: 1, why: "Oversight and risk." },
            { text: "Designing the network everything will run on", bin: 2, why: "Building it." },
            { text: "Who answers when it breaks at night?", bin: 3, why: "Running it." },
            { text: "New job titles and new habits", bin: 0, why: "Roles and culture." },
            { text: "Agreeing how fast incidents must be fixed", bin: 3, why: "Service levels belong to running it." },
          ],
        },
      },
      {
        title: "What it should get you.",
        text: ["AWS names four results: **less business risk**, **better ESG performance** (environment, society, governance), **more revenue**, and **more efficient operations**."],
        source: `${AWS}cloud-adoption-framework/`,
        ask: "d1-mig-22",
      },
      {
        title: "Move it as it is, or nearly.",
        text: [],
        rows: [
          ["Rehost", "Lift and shift. No changes."],
          ["Relocate", "Move it to another platform or account, unchanged, still in use"],
          ["Replatform", "A few improvements on the way"],
        ],
        source: STRATEGIES,
        ask: "d4-supportmig-23",
      },
      {
        title: "Change it, or don't move it.",
        text: [],
        rows: [
          ["Refactor", "Rebuild it for the cloud"],
          ["Repurchase", "Buy a different product, often online"],
          ["Retain", "Leave it where it is, for now"],
          ["Retire", "Switch it off"],
        ],
        source: STRATEGIES,
        ask: "d4-supportmig-25",
      },
      {
        title: "Which R is it?",
        text: ["Ask how much the app changes: nothing, a little, a lot, or it goes away."],
        source: STRATEGIES,
        sort: {
          prompt: "Which strategy?",
          bins: ["Rehost", "Replatform", "Refactor", "Retire"],
          items: [
            { text: "Copy the servers to EC2 without touching the code", bin: 0, why: "Lift and shift." },
            { text: "Same app, but the database becomes RDS", bin: 1, why: "One improvement on the way." },
            { text: "Split the old app into Lambda functions", bin: 2, why: "A rebuild." },
            { text: "Nobody has opened this app since 2019", bin: 3, why: "Switch it off." },
            { text: "The lease ends in May and there is no time for changes", bin: 0, why: "The quickest way to move as it is." },
            { text: "Rewrite it so it can grow piece by piece", bin: 2, why: "The design itself changes." },
          ],
        },
      },
    ],
    again: ["d1-mig-01", "d4-supportmig-24", "d1-mig-02"],
    test: ["d1-mig-04", "d1-mig-23", "d4-supportmig-35", "d4-supportmig-36", "d4-supportmig-34"],
  },
  {
    slug: "tools-for-a-move",
    day: 6,
    domain: 1,
    title: "Tools for a move",
    promise: "put the migration tools in the order you would use them",
    lesson: "migration-and-the-caf",
    cards: [
      {
        title: "First, what would it cost?",
        text: [
          "**Migration Evaluator** looks at what you run today and works out what it would cost on AWS.",
          "It gives you the numbers for the person who has to say yes.",
        ],
        source: `${AWS}migration-evaluator/`,
        ask: "d1-mig-20",
      },
      {
        title: "Then, what do we have?",
        text: [
          "Nobody has a full list of the servers, or knows which ones need each other.",
          "**AWS Application Discovery Service** collects it from your data center.",
        ],
        source: `${DOCS}application-discovery/latest/userguide/what-is-appdiscovery.html`,
        ask: "d1-mig-21",
      },
      {
        title: "Now move the servers.",
        text: [
          "**AWS Application Migration Service** keeps copying your servers to AWS while they work, then starts them there as EC2 instances.",
          "It is the tool for **rehosting**. For databases, use DMS.",
        ],
        source: `${DOCS}mgn/latest/ug/what-is-mgn.html`,
        ask: "d4-supportmig-28",
      },
      {
        title: "All along, where are we up to?",
        text: [
          "**AWS Migration Hub** shows every app you are moving and how far along it is, whichever tools you use.",
          "AWS closes it, and Application Discovery Service, on March 31, 2027. Both are still on the exam's list.",
        ],
        source: `${DOCS}migrationhub/latest/ug/whatishub.html`,
        ask: "d4-supportmig-27",
      },
      {
        title: "Which tool, and when?",
        text: ["Cost, list, move, follow. Four jobs in a sensible order."],
        source: `${AWS}migration-evaluator/`,
        sort: {
          prompt: "Which tool fits?",
          bins: ["Migration Evaluator", "Application Discovery", "Application Migration", "Migration Hub"],
          items: [
            { text: "Convince the finance director", bin: 0, why: "It builds the business case." },
            { text: "Which servers talk to each other?", bin: 1, why: "It finds out what depends on what." },
            { text: "Copy 300 servers to EC2 with little downtime", bin: 2, why: "Rehosting is its job." },
            { text: "See how far every app has got", bin: 3, why: "One place to follow the move." },
            { text: "Compare today's costs with AWS", bin: 0, why: "Numbers first." },
            { text: "Make a list of what runs in the old data center", bin: 1, why: "Discovery comes before moving." },
          ],
        },
      },
    ],
    again: ["d4-supportmig-32", "d4-supportmig-26", "d1-mig-03"],
    test: ["d4-supportmig-20", "d4-supportmig-21", "d4-supportmig-16", "d4-supportmig-17", "d4-supportmig-13"],
  },
];
