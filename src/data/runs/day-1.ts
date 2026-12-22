import type { Run } from "@/lib/types";

const DOCS = "https://docs.aws.amazon.com/";
const OVERVIEW = `${DOCS}whitepapers/latest/aws-overview/`;
const WA = `${DOCS}wellarchitected/latest/framework/`;
const SIX = `${OVERVIEW}six-advantages-of-cloud-computing.html`;

export const DAY_1: Run[] = [
  {
    slug: "what-the-cloud-is",
    day: 1,
    domain: 1,
    title: "What the cloud is",
    promise: "say what the cloud is, who owns the hardware, and what hybrid means",
    lesson: "what-is-cloud-computing",
    cards: [
      {
        title: "You rent computers instead of buying them.",
        text: [
          "Cloud computing means getting servers, storage, and databases over the internet when you ask for them, and paying for what you use.",
          "The words to remember are **on demand** and **pay as you go**.",
        ],
        source: "https://aws.amazon.com/what-is-cloud-computing/",
        ask: "d1-concepts-02",
      },
      {
        title: "One side asks, the other side answers.",
        text: [
          "Your browser is a **client**: it sends a request. The machine that sends the page back is a **server**.",
          "On AWS that server is often an EC2 instance, which is a virtual server you rent.",
        ],
        source: `${DOCS}AWSEC2/latest/UserGuide/concepts.html`,
        ask: "d1-concepts-32",
      },
      {
        title: "AWS owns the hardware. You use it from a web page.",
        text: [
          "AWS buys the machines, plugs them in, and replaces them when they break. You never own one.",
          "You set up what you need from a web page, and AWS keeps the hardware behind it running.",
        ],
        source: `${OVERVIEW}what-is-cloud-computing.html`,
        ask: "d1-concepts-29",
      },
      {
        title: "Three places a system can run.",
        text: ["On-premises gives up most of what the cloud is good at. Some companies choose it for machines nobody else uses."],
        rows: [
          ["Cloud", "Every part on AWS"],
          ["Hybrid", "Part on AWS, part in your building"],
          ["On-premises", "All in your building. Also called private cloud."],
        ],
        source: `${OVERVIEW}types-of-cloud-computing.html`,
        sort: {
          prompt: "Where does it run?",
          bins: ["Cloud", "Hybrid", "On-premises"],
          items: [
            { text: "A new app with every part on AWS", bin: 0, why: "Nothing sits in a company building." },
            { text: "A factory's own servers, with no public cloud", bin: 2, why: "Everything stays in its own building." },
            { text: "A bank's old mainframe feeding reports built on AWS", bin: 1, why: "Two places, connected." },
            { text: "A startup that has never owned a server", bin: 0, why: "It has nothing on its own premises." },
            { text: "A company halfway through a two-year move to AWS", bin: 1, why: "Old and new run side by side until the move ends." },
            { text: "Virtual machines in a company's own data center", bin: 2, why: "AWS calls this on-premises, or private cloud." },
          ],
        },
      },
      {
        title: "Halfway counts as hybrid.",
        text: [
          "A company moving to AWS over two years has some systems in its building and some in the cloud, linked together. That is **hybrid**.",
          "So is keeping one system at home for good because a rule says so.",
        ],
        source: `${OVERVIEW}types-of-cloud-computing.html`,
        ask: "d1-concepts-09",
      },
      {
        title: "Stop the server and its meter stops.",
        text: [
          "A running server is billed for the time it runs, busy or not. A **stopped** one is not.",
          "Its disk still costs a little, because the disk is still there.",
        ],
        source: `${DOCS}AWSEC2/latest/UserGuide/ec2-instance-lifecycle.html`,
        ask: "d1-concepts-27",
      },
    ],
    again: ["d1-concepts-07", "d1-concepts-03", "d1-concepts-10"],
    test: ["d1-concepts-05", "d1-concepts-08", "d1-concepts-12", "d1-concepts-16", "d1-concepts-30"],
  },
  {
    slug: "why-companies-move",
    day: 1,
    domain: 1,
    title: "Why companies move",
    promise: "name the six advantages of cloud computing and spot each one in a question",
    lesson: "six-benefits-of-the-cloud",
    cards: [
      {
        title: "One big bill becomes many small ones.",
        text: [
          "Buying servers is a **fixed expense**: you pay before you know whether you needed them. On AWS you pay for what you use, which is a **variable expense**.",
          "Accountants call it capital expenditure turning into operational expenditure.",
        ],
        source: SIX,
        ask: "d1-econ-07",
      },
      {
        title: "Everyone's usage adds up, and your price drops.",
        text: [
          "AWS pools the usage of hundreds of thousands of customers, so each unit costs less than you could manage alone. Part of that comes back to you as lower prices.",
          "The name for it is **economies of scale**.",
        ],
        source: SIX,
        ask: "d1-econ-02",
      },
      {
        title: "No more guessing how many servers to buy.",
        text: [
          "Buy too many and they sit idle. Buy too few and the site falls over on a busy day.",
          "On AWS you add and remove servers within minutes, so you can **stop guessing capacity**.",
        ],
        source: SIX,
        ask: "d1-econ-03",
      },
      {
        title: "Minutes instead of weeks.",
        text: [
          "Getting a new server used to take weeks. On AWS it takes minutes, so an idea is cheap to try and just as cheap to drop.",
          "That is **speed and agility**.",
        ],
        source: SIX,
        ask: "d1-econ-04",
      },
      {
        title: "Your customers never see the server room.",
        text: [
          "Racking, stacking, and powering machines takes people and money, and none of it makes your product better.",
          "Hand it to AWS and you **stop spending money running and maintaining data centers**.",
        ],
        source: SIX,
        ask: "d1-econ-05",
      },
      {
        title: "Open in another country this afternoon.",
        text: [
          "AWS has data centers around the world. A few clicks put your app close to customers in several countries, so it answers them faster.",
          "That is **go global in minutes**.",
        ],
        source: SIX,
        ask: "d1-econ-06",
      },
      {
        title: "All six on one card.",
        text: [],
        rows: [
          ["Variable expense", "Pay for what you use"],
          ["Economies of scale", "Shared usage, lower price"],
          ["Stop guessing", "Add and remove as you go"],
          ["Speed and agility", "Minutes, not weeks"],
          ["No data centers", "AWS does the racking"],
          ["Go global", "Close to users anywhere"],
        ],
        source: SIX,
        sort: {
          prompt: "Which advantage is it?",
          bins: ["Stop guessing", "Speed and agility", "Variable expense", "Go global"],
          items: [
            { text: "Half the servers sit idle after the holiday rush", bin: 0, why: "Too many were bought for one busy week." },
            { text: "A new test environment is ready before lunch", bin: 1, why: "Minutes instead of weeks." },
            { text: "No hardware invoice in January", bin: 2, why: "Nothing is bought before it is used." },
            { text: "Players in Brazil connect to a server in Brazil", bin: 3, why: "The app runs near them." },
            { text: "The site ran out of room during a sale", bin: 0, why: "Too few were bought." },
            { text: "Ten ideas tried this month, eight dropped", bin: 1, why: "Trying is cheap when servers come and go." },
            { text: "The bill falls in a quiet month", bin: 2, why: "You pay for what you use." },
          ],
        },
      },
    ],
    again: ["d1-econ-15", "d1-econ-30", "d1-econ-21"],
    test: ["d1-econ-27", "d1-concepts-24", "d1-concepts-21", "d1-concepts-28", "d1-elast-17"],
  },
  {
    slug: "what-moving-saves",
    day: 1,
    domain: 1,
    title: "What moving saves",
    promise: "explain where the savings come from, and what BYOL and rightsizing mean",
    lesson: "six-benefits-of-the-cloud",
    cards: [
      {
        title: "A server room costs more than the servers.",
        text: [
          "It needs power, cooling, space, spare parts, and people, all year. Add everything up and you have the **total cost of ownership**.",
          "AWS takes those lines off your bill. Writing your own software still costs what it did.",
        ],
        source: SIX,
        ask: "d1-econ-28",
      },
      {
        title: "Fixed or variable?",
        text: ["The exam also says **capital expense** for buying up front and **operating expense** for paying as you go."],
        rows: [
          ["Fixed", "The same whether you use it or not"],
          ["Variable", "Goes up and down with use"],
        ],
        source: SIX,
        sort: {
          prompt: "Fixed or variable?",
          bins: ["Fixed", "Variable"],
          items: [
            { text: "Twelve servers bought in January", bin: 0, why: "Paid for before anyone uses them." },
            { text: "The hours a test server ran last month", bin: 1, why: "Stop it and the cost stops." },
            { text: "A ten-year lease on a server room", bin: 0, why: "Due every month, busy or empty." },
            { text: "Photos kept in S3, billed by the gigabyte", bin: 1, why: "Fewer photos, smaller bill." },
            { text: "Network gear for a new building", bin: 0, why: "Bought up front." },
            { text: "Data sent to customers over the internet", bin: 1, why: "More downloads, higher bill." },
          ],
        },
      },
      {
        title: "Bring your licenses, or rent them.",
        text: [
          "If you already own a software license, **Bring Your Own License** (BYOL) lets you use it on AWS.",
          "If you don't, pick a server whose price has the **license included**. When you stop the server, you stop paying for both.",
        ],
        source: `${DOCS}license-manager/latest/userguide/license-conversion.html`,
        ask: "d1-lic-01",
      },
      {
        title: "Someone has to count the licenses.",
        text: [
          "Use more copies than you paid for and the vendor will want its money.",
          "**AWS License Manager** tracks how many you are using, across accounts, and can block a server that would go over the limit.",
        ],
        source: `${DOCS}license-manager/latest/userguide/license-manager.html`,
        ask: "d1-lic-03",
      },
      {
        title: "Pay for the size you use.",
        text: [
          "**Rightsizing** means matching each server to the work it does. If it is five percent busy, make it smaller. The size can be changed at any time.",
          "**AWS Compute Optimizer** looks at past use and tells you which size would fit.",
        ],
        source: `${DOCS}compute-optimizer/latest/ug/what-is-compute-optimizer.html`,
        ask: "d1-econ-36",
      },
      {
        title: "Write it once, build it a hundred times.",
        text: [
          "**Automation** means a template builds your environment, not a person clicking. **AWS CloudFormation** reads the template and builds everything in it as one unit.",
          "Copies are cheap, every change is recorded, and a bad one can be undone.",
        ],
        source: `${WA}design-principles.html`,
        ask: "d1-econ-39",
      },
    ],
    again: ["d1-lic-02", "d1-lic-04", "d1-econ-13"],
    test: ["d1-econ-37", "d3-ec2-17", "d1-econ-08", "d1-econ-38", "d1-econ-33"],
  },
  {
    slug: "regions-zones-and-edges",
    day: 1,
    domain: 3,
    title: "Regions, zones, and edges",
    promise: "tell a Region, a zone, and an edge location apart, and pick a Region",
    lesson: "global-infrastructure-and-resilience",
    cards: [
      {
        title: "A Region is a place on the map.",
        text: [
          "AWS groups its data centers into **Regions**, such as Ohio, Frankfurt, or Tokyo. You choose which ones hold your data.",
          "Each Region is kept apart from the others, so trouble in one does not spread to the next.",
        ],
        source: `${DOCS}accounts/latest/reference/manage-acct-regions.html`,
        ask: "d1-global-06",
      },
      {
        title: "A zone is a separate set of buildings.",
        text: [
          "Every Region has at least three **Availability Zones**. A zone is one or more data centers with its own power, cooling, and network.",
          "If one zone goes dark, the others keep going. Put copies of your app in two or more.",
        ],
        source: "https://aws.amazon.com/about-aws/global-infrastructure/regions_az/",
        ask: "d1-global-04",
      },
      {
        title: "Far enough apart, close enough to talk.",
        text: [
          "Zones in a Region are many kilometers apart, but within 100 km of each other, so one fire is unlikely to reach two.",
          "Fast private fiber joins them, so your app can run in several at once.",
        ],
        source: "https://aws.amazon.com/about-aws/global-infrastructure/regions_az/",
        ask: "d1-global-05",
      },
      {
        title: "Edge locations keep copies near your users.",
        text: [
          "**Edge locations** are small data centers all over the world. They hold copies of pictures, videos, and pages.",
          "**Amazon CloudFront** uses them, so a visitor in Cairo doesn't wait for a server in Ohio.",
        ],
        source: `${DOCS}AmazonCloudFront/latest/DeveloperGuide/Introduction.html`,
        ask: "d1-global-20",
      },
      {
        title: "Four questions pick the Region.",
        text: ["If a law decides where the data lives, it beats the other three."],
        rows: [
          ["Law", "Must the data stay in one country?"],
          ["Distance", "Where are the users?"],
          ["Services", "Is what you need offered there?"],
          ["Price", "What does it cost there?"],
        ],
        source:
          "https://aws.amazon.com/blogs/architecture/what-to-consider-when-selecting-a-region-for-your-workloads/",
        ask: "d1-global-14",
      },
      {
        title: "When the Region is still too far away.",
        text: ["Both use the same tools as the rest of AWS. Watch for **very low latency** or **on premises** in the question."],
        rows: [
          ["Local Zone", "An extension of a Region, close to a big city"],
          ["Outposts", "AWS servers in your own building"],
        ],
        source: `${DOCS}local-zones/latest/ug/how-local-zones-work.html`,
        ask: "d1-global-11",
      },
    ],
    again: ["d1-global-25", "d1-global-16", "d1-global-34"],
    test: ["d1-global-13", "d1-global-17", "d1-global-23", "d1-global-28", "d1-global-21"],
  },
  {
    slug: "staying-up",
    day: 1,
    domain: 1,
    title: "Staying up when something breaks",
    promise: "tell high availability, fault tolerance, and elasticity apart",
    lesson: "global-infrastructure-and-resilience",
    cards: [
      {
        title: "Two zones beat one.",
        text: [
          "Everything breaks sooner or later. If your app runs in one zone and that zone goes down, so does your app.",
          "Run it in **several Availability Zones**, and have broken servers replaced automatically. That is **high availability**.",
        ],
        source: `${DOCS}AWSEC2/latest/UserGuide/using-regions-availability-zones.html`,
        ask: "d1-resil-01",
      },
      {
        title: "Fault tolerant means nobody noticed.",
        text: [
          "**High availability** keeps downtime short. **Fault tolerance** goes further: a part fails and the system carries on without stopping.",
          "A plane that loses one engine and keeps flying is fault tolerant.",
        ],
        source: `${WA}rel10-bp01.html`,
        ask: "d1-resil-03",
      },
      {
        title: "Grow for the rush, shrink after it.",
        text: [
          "**Elasticity** is adding resources when demand rises and giving them back when it falls, with nobody touching anything.",
          "If a person has to remember to switch servers off, it isn't elastic.",
        ],
        source: `${WA}rel07.html`,
        ask: "d1-elast-01",
      },
      {
        title: "Bigger, or more?",
        text: ["One big server is still one thing that can break. Several small ones share the work and the risk."],
        rows: [
          ["Scale up", "Swap in a bigger server (vertical)"],
          ["Scale out", "Add more servers (horizontal)"],
        ],
        source: `${WA}definitions.html`,
        ask: "d1-elast-23",
      },
      {
        title: "Elastic and available are different promises.",
        text: [
          "Ten servers in one zone can grow to twenty and still vanish together when the zone fails.",
          "Elasticity answers **how much**. Availability answers **what if**. A good design has both.",
        ],
        source: `${WA}rel10-bp01.html`,
        ask: "d1-concepts-38",
      },
      {
        title: "Keep the parts at arm's length.",
        text: [
          "When every part calls the next one directly, one failure knocks over the whole row. Put a queue or a load balancer in between and each part can fail or grow alone.",
          "This is **loose coupling**.",
        ],
        source: `${WA}rel04-bp02.html`,
        ask: "d1-resil-30",
      },
    ],
    again: ["d1-elast-05", "d1-resil-20", "d1-elast-31"],
    test: ["d1-elast-03", "d1-elast-09", "d1-resil-36", "d1-elast-38", "d1-elast-37"],
  },
  {
    slug: "recovering-from-a-disaster",
    day: 1,
    domain: 1,
    title: "Recovering from a disaster",
    promise: "read RTO and RPO in a question and match them to a recovery plan",
    lesson: "global-infrastructure-and-resilience",
    cards: [
      {
        title: "RTO: how long can you be down?",
        text: [
          "The **Recovery Time Objective** is the longest outage the business can accept. If the shop must be back within an hour, the RTO is one hour.",
          "T is for time.",
        ],
        source: `${WA}rel-availability-and-recovery-objectives.html`,
        ask: "d1-resil-21",
      },
      {
        title: "RPO: how much work can you lose?",
        text: [
          "The **Recovery Point Objective** is how old your last good copy may be. Back up once a night and you can lose a day of orders, so the RPO is a day.",
          "P is for the point you go back to.",
        ],
        source: `${WA}rel-availability-and-recovery-objectives.html`,
        ask: "d1-resil-22",
      },
      {
        title: "Four plans, from cheap and slow to costly and fast.",
        text: ["Faster recovery costs more, because more is already running."],
        rows: [
          ["Backup and restore", "Rebuild from backups. Up to a day."],
          ["Pilot light", "Data live, servers off. Tens of minutes."],
          ["Warm standby", "A small copy is running. Minutes."],
          ["Multi-site", "Full copies run at once. Near zero."],
        ],
        source: `${WA}rel13-bp02.html`,
        ask: "d1-resil-25",
      },
      {
        title: "Can the spare take a visitor right now?",
        text: [
          "**Pilot light**: the data is up to date, but servers must be started before anyone can use it.",
          "**Warm standby**: a small version is running. It takes visitors at once, then grows.",
        ],
        source: `${WA}rel13-bp02.html`,
        ask: "d1-resil-27",
      },
      {
        title: "Zones for a fire, Regions for something bigger.",
        text: [
          "Several zones in one Region cover a fire, a flood, or a power cut. A second **Region** covers the rare day a whole Region is unavailable.",
          "A second Region also brings you closer to distant users.",
        ],
        source: `${WA}rel13-bp02.html`,
        ask: "d1-resil-18",
      },
      {
        title: "A spare set of servers on AWS.",
        text: [
          "**AWS Elastic Disaster Recovery** keeps copying your servers to AWS, even servers in your own building.",
          "When they go down, it starts the copies within minutes.",
        ],
        source: `${DOCS}drs/latest/userguide/what-is-drs.html`,
        ask: "d3-oth-17",
      },
      {
        title: "Three habits that make a plan work.",
        text: [
          "Keep a copy of your backups in **another Region**. Describe the setup in a **template**, so it can be rebuilt quickly.",
          "Then **practice**. A recovery nobody has tried is a guess.",
        ],
        source: `${WA}rel13-bp02.html`,
        ask: "d1-resil-28",
      },
    ],
    again: ["d1-resil-24", "d1-resil-26", "d1-resil-23"],
    test: ["d1-resil-37", "d1-resil-38", "d1-resil-08", "d1-resil-19", "d3-global-39"],
  },
  {
    slug: "the-six-pillars",
    day: 1,
    domain: 1,
    title: "The six pillars",
    promise: "name the six pillars and say which one a situation is about",
    lesson: "well-architected-framework",
    cards: [
      {
        title: "Advice on building well, and a chat about it.",
        text: [
          "The **AWS Well-Architected Framework** sorts its advice into six **pillars**. A review is a conversation that finds things to improve. Nobody passes or fails.",
          "The free **Well-Architected Tool** asks you the questions.",
        ],
        source: `${WA}framework.html`,
        ask: "d1-warch-02",
      },
      {
        title: "The six, one line each.",
        text: [],
        rows: [
          ["Operational excellence", "Run it well, keep improving"],
          ["Security", "Protect data and access"],
          ["Reliability", "Keep working, recover fast"],
          ["Performance efficiency", "Use the right resources well"],
          ["Cost optimization", "Waste no money"],
          ["Sustainability", "Use less energy"],
        ],
        source: `${WA}definitions.html`,
        ask: "d1-warch-42",
      },
      {
        title: "Running it: operational excellence.",
        text: [
          "Automating routine work, watching how things run, and learning from every incident all belong to **operational excellence**.",
          "Clue words: runbooks, post-incident reviews, small changes.",
        ],
        source: `${WA}ops-design-principles.html`,
        ask: "d1-warch-16",
      },
      {
        title: "Staying up, or being quick?",
        text: [
          "**Reliability** is carrying on when something fails: spare copies, automatic recovery, tested backups.",
          "**Performance efficiency** is speed and fit: the right server type, caching, newer services.",
        ],
        source: `${WA}definitions.html`,
        ask: "d1-warch-12",
      },
      {
        title: "One change can help two pillars.",
        text: [
          "Shrinking an idle server cuts the bill, which is **cost optimization**. It also uses less energy, which is **sustainability**.",
          "In a question, look at the reason given: money or the environment.",
        ],
        source: `${WA}sus-design-principles.html`,
        ask: "d1-warch-43",
      },
      {
        title: "Listen for the clue word.",
        text: [],
        rows: [
          ["Reliability", "outage, failover, backup"],
          ["Performance", "slow, latency, instance type"],
          ["Cost", "bill, idle, discount"],
          ["Sustainability", "energy, carbon, footprint"],
        ],
        source: `${WA}workloads.html`,
        sort: {
          prompt: "Which pillar is it about?",
          bins: ["Reliability", "Performance", "Cost", "Sustainability"],
          items: [
            { text: "The database fails over to its standby", bin: 0, why: "It keeps working after a failure." },
            { text: "Pages load slowly at lunchtime", bin: 1, why: "Speed is a performance matter." },
            { text: "Test servers run all weekend with nobody on them", bin: 2, why: "Money spent on nothing." },
            { text: "The batch job moves to chips that use less power", bin: 3, why: "The reason given is energy." },
            { text: "The team practices losing a zone", bin: 0, why: "Testing recovery makes a system reliable." },
            { text: "A cache is added so pages come back faster", bin: 1, why: "Better use of resources, for speed." },
            { text: "A Savings Plan replaces full-price servers", bin: 2, why: "Same work, smaller bill." },
          ],
        },
      },
      {
        title: "Practice the bad day.",
        text: [
          "The framework also has six general habits. Three to know: **stop guessing** capacity, **test at full size** and then switch the test off, and hold **game days**, where you break things on purpose to practice.",
        ],
        source: `${WA}design-principles.html`,
        ask: "d1-warch-25",
      },
    ],
    again: ["d1-warch-20", "d1-warch-40", "d1-warch-19"],
    test: ["d1-warch-13", "d1-warch-15", "d1-warch-17", "d1-warch-34", "d1-warch-35"],
  },
];
