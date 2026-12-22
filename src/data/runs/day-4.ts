import type { Run } from "@/lib/types";

const DOCS = "https://docs.aws.amazon.com/";
const EC2 = `${DOCS}AWSEC2/latest/UserGuide/`;
const SCALING = `${DOCS}autoscaling/ec2/userguide/`;
const COMPUTE = `${DOCS}whitepapers/latest/aws-overview/compute-services.html`;
const VPC = `${DOCS}vpc/latest/userguide/`;
const S3 = `${DOCS}AmazonS3/latest/userguide/`;

export const DAY_4: Run[] = [
  {
    slug: "renting-a-server",
    day: 4,
    domain: 3,
    title: "Renting a server",
    promise: "pick an EC2 instance family, and know what stopping one does",
    lesson: "ec2-fundamentals",
    cards: [
      {
        title: "The instance type sets the size.",
        text: [
          "**Amazon EC2** rents you a virtual server, called an instance. Its **instance type** decides how much CPU, memory, storage, and network it gets.",
          "You can change the type later, so the first choice doesn't have to be perfect.",
        ],
        source: `${EC2}concepts.html`,
        ask: "d3-ec2-02",
      },
      {
        title: "Pick the family that fits the work.",
        text: [],
        rows: [
          ["General purpose", "A bit of everything"],
          ["Compute optimized", "Heavy sums: batch jobs, video encoding"],
          ["Memory optimized", "Huge data sets kept in memory"],
          ["Storage optimized", "Reading and writing huge local files"],
          ["Accelerated", "Graphics and machine learning"],
        ],
        source: `${EC2}instance-types.html`,
        ask: "d3-ec2-13",
      },
      {
        title: "Which family?",
        text: ["Find the thing the work needs most: processor, memory, disk, or graphics chip."],
        source: `${EC2}instance-types.html`,
        sort: {
          prompt: "Which family fits?",
          bins: ["Compute", "Memory", "Storage", "Accelerated"],
          items: [
            { text: "Converting thousands of videos", bin: 0, why: "Long, heavy processor work." },
            { text: "A cache that answers from RAM and never touches a disk", bin: 1, why: "RAM is the thing it needs most." },
            { text: "Training a model on graphics chips", bin: 3, why: "GPUs come with accelerated instances." },
            { text: "Reading terabytes from local disks, nonstop", bin: 2, why: "Fast local storage matters most." },
            { text: "Nightly batch calculations", bin: 0, why: "The processor is the limit." },
            { text: "Live analytics over a data set held in RAM", bin: 1, why: "Memory again." },
          ],
        },
      },
      {
        title: "An AMI is the server's starting picture.",
        text: [
          "An **Amazon Machine Image** holds the operating system and the software. Start one server from it or a hundred, and they all begin the same.",
          "A **user data** script can finish the setup. It runs once, on the first start.",
        ],
        source: `${EC2}AMIs.html`,
        ask: "d3-ec2-03",
      },
      {
        title: "Stopped is not the same as terminated.",
        text: ["Some servers also have disks inside the host, called **instance store**. Stopping wipes those."],
        rows: [
          ["Stop", "Switched off. You still pay for its EBS disk."],
          ["Terminate", "Deleted for good."],
        ],
        source: `${EC2}ec2-instance-lifecycle.html`,
        ask: "d3-ec2-07",
      },
      {
        title: "Two easier ways to start.",
        text: ["Beanstalk leaves you in control: you can open and change everything it built."],
        rows: [
          ["Elastic Beanstalk", "Upload code, it builds and scales the servers"],
          ["Lightsail", "A small server for one low monthly price"],
        ],
        source: COMPUTE,
        ask: "d3-compute-26",
      },
    ],
    again: ["d3-ec2-12", "d3-compute-31", "d3-ec2-36"],
    test: ["d3-ec2-16", "d3-ec2-37", "d3-ec2-08", "d3-compute-27", "d3-ec2-06"],
  },
  {
    slug: "grow-and-shrink",
    day: 4,
    domain: 3,
    title: "Grow and shrink",
    promise: "explain Auto Scaling, and choose the right load balancer",
    lesson: "scaling-and-load-balancing",
    cards: [
      {
        title: "Auto Scaling keeps the number you asked for.",
        text: [
          "An **Auto Scaling group** is a set of servers with three numbers: a minimum, a maximum, and the number you want right now, called **desired capacity**.",
          "It starts and stops servers to match.",
        ],
        source: `${SCALING}what-is-amazon-ec2-auto-scaling.html`,
        ask: "d3-scale-03",
      },
      {
        title: "It swaps out the broken ones.",
        text: [
          "The group checks its servers. When one fails, it starts a new one in its place.",
          "That is worth having even when your traffic never changes: the number of working servers stays the same.",
        ],
        source: `${SCALING}what-is-amazon-ec2-auto-scaling.html`,
        ask: "d3-scale-06",
      },
      {
        title: "Three ways to decide when.",
        text: [],
        rows: [
          ["Dynamic", "Follows a live number, such as CPU use"],
          ["Scheduled", "Follows the clock, such as weekdays at 8"],
          ["Predictive", "Learns from past traffic and starts early"],
        ],
        source: `${SCALING}scaling-overview.html`,
        ask: "d3-scale-10",
      },
      {
        title: "A load balancer shares out the visitors.",
        text: [
          "**Elastic Load Balancing** sends each request to a healthy server, across several zones. One that fails its check gets no visitors until it recovers.",
          "Servers that Auto Scaling adds join by themselves, and leave when they are removed.",
        ],
        source: `${DOCS}elasticloadbalancing/latest/application/introduction.html`,
        ask: "d3-scale-30",
      },
      {
        title: "Three load balancers to know.",
        text: [],
        rows: [
          ["Application", "Web requests. Chooses by path or by host name."],
          ["Network", "Millions of TCP or UDP connections, very fast, fixed IP address."],
          ["Gateway", "Sends all traffic through firewall appliances."],
        ],
        source: "https://aws.amazon.com/elasticloadbalancing/features/",
        ask: "d3-scale-21",
      },
      {
        title: "Which load balancer?",
        text: ["Web pages, raw speed, or inspection? The question tells you which one matters."],
        source: "https://aws.amazon.com/elasticloadbalancing/features/",
        sort: {
          prompt: "Which one fits?",
          bins: ["Application", "Network", "Gateway"],
          items: [
            { text: "Send /pay to one service and /cart to another", bin: 0, why: "It reads the path of the request." },
            { text: "Millions of UDP packets from a live game", bin: 1, why: "Built for raw speed." },
            { text: "Pass all traffic through another company's firewall", bin: 2, why: "It puts appliances in the path." },
            { text: "Customers can only allow one fixed IP address", bin: 1, why: "It has a static address." },
            { text: "Two websites, two names, one balancer", bin: 0, why: "It chooses by host name." },
            { text: "Every packet inspected before it reaches the app", bin: 2, why: "Inspection is its whole job." },
          ],
        },
      },
    ],
    again: ["d3-scale-13", "d3-scale-24", "d3-scale-17"],
    test: ["d3-scale-29", "d3-scale-16", "d3-scale-26", "d3-scale-33", "d3-scale-22"],
  },
  {
    slug: "no-server-to-look-after",
    day: 4,
    domain: 3,
    title: "No server to look after",
    promise: "choose between Lambda, containers, Fargate, and Batch",
    lesson: "serverless-and-containers",
    cards: [
      {
        title: "Serverless means AWS runs the servers.",
        text: [
          "The servers are still there. AWS starts them, patches them, and adds more when it gets busy, and you pay for what runs.",
          "In return you give up the operating system. You can't sign in to it or change it.",
        ],
        source: COMPUTE,
        ask: "d3-compute-10",
      },
      {
        title: "Lambda runs your code when something happens.",
        text: [
          "A file arrives, a page is opened, the clock strikes nine: **AWS Lambda** runs a function.",
          "A run can last **30 minutes** at most (older notes say 15), so long jobs go elsewhere. More memory also means more CPU.",
        ],
        source: `${DOCS}lambda/latest/dg/configuration-timeout.html`,
        ask: "d3-compute-05",
      },
      {
        title: "A container is an app packed with all it needs.",
        text: [],
        rows: [
          ["Amazon ECS", "AWS's own way to run containers"],
          ["Amazon EKS", "The same job, with Kubernetes"],
          ["Amazon ECR", "Where container images are stored"],
        ],
        source: `${DOCS}eks/latest/userguide/what-is-eks.html`,
        ask: "d3-compute-18",
      },
      {
        title: "Fargate removes the servers underneath.",
        text: [
          "Containers have to run on something. Put them on EC2 and you look after those servers.",
          "Choose **AWS Fargate** and you only say how much CPU and memory you need. It works with both ECS and EKS.",
        ],
        source: "https://aws.amazon.com/fargate/",
        ask: "d3-compute-19",
      },
      {
        title: "Batch works through a pile of jobs.",
        text: [
          "Some work isn't an app. It is ten thousand jobs that start, finish, and stop.",
          "**AWS Batch** lines them up and brings in the right amount of computing. There is no batch software to install.",
        ],
        source: COMPUTE,
        ask: "d3-compute-38",
      },
      {
        title: "Who runs the server?",
        text: [],
        rows: [
          ["EC2", "You do, operating system and all"],
          ["Fargate", "AWS does. You bring containers."],
          ["Lambda", "AWS does. You bring a function."],
        ],
        source: COMPUTE,
        sort: {
          prompt: "Where should it run?",
          bins: ["EC2", "Fargate", "Lambda", "Batch"],
          items: [
            { text: "Resize a photo each time one is uploaded", bin: 2, why: "Short work, started by an event." },
            { text: "An app that needs its own kernel settings", bin: 0, why: "Only EC2 gives you the operating system." },
            { text: "A web service in containers, with no servers to manage", bin: 1, why: "Containers without the machines." },
            { text: "Fifty thousand simulations tonight", bin: 3, why: "A pile of jobs that finish." },
            { text: "Five seconds of code, once an hour", bin: 2, why: "You pay only while it runs." },
            { text: "Old software that has to be installed by hand", bin: 0, why: "You need to sign in to the server." },
          ],
        },
      },
    ],
    again: ["d3-compute-12", "d3-compute-35", "d3-compute-25"],
    test: ["d3-compute-11", "d3-compute-20", "d3-compute-22", "d3-compute-37", "d3-compute-08"],
  },
  {
    slug: "your-network",
    day: 4,
    domain: 3,
    title: "Your network on AWS",
    promise: "say what makes a subnet public, and how private servers reach the outside",
    lesson: "vpc-networking",
    cards: [
      {
        title: "A VPC is your own fenced-off network.",
        text: [
          "**Amazon VPC** gives you a private network on AWS, kept apart from every other customer's.",
          "You divide it into **subnets**. Each subnet is a range of addresses inside one Availability Zone.",
        ],
        source: `${VPC}what-is-amazon-vpc.html`,
        ask: "d3-net-03",
      },
      {
        title: "A route makes a subnet public.",
        text: [
          "A **route table** decides where traffic goes. If it sends internet traffic to an **internet gateway**, the subnet is public.",
          "Take that route away and the same subnet is private. Databases belong there.",
        ],
        source: `${VPC}VPC_Internet_Gateway.html`,
        ask: "d3-net-04",
      },
      {
        title: "Out, but not in.",
        text: [
          "Private servers still need updates. A **NAT gateway** sits in a public subnet and passes their requests out to the internet.",
          "Nobody outside can start a connection back in.",
        ],
        source: `${VPC}vpc-nat-gateway.html`,
        ask: "d3-net-07",
      },
      {
        title: "A private door to AWS services.",
        text: ["A **VPC endpoint** lets a private server reach an AWS service without touching the internet."],
        rows: [
          ["Gateway endpoint", "S3 and DynamoDB, by a route. No charge."],
          ["Interface endpoint", "Other services, by a private address. Uses PrivateLink."],
        ],
        source: `${DOCS}vpc/latest/privatelink/concepts.html`,
        ask: "d3-net-18",
      },
      {
        title: "One hub for many networks.",
        text: [
          "Joining thirty networks to each other one pair at a time takes hundreds of links.",
          "**AWS Transit Gateway** sits in the middle. Each VPC or office connects to it once.",
        ],
        source: `${DOCS}vpc/latest/tgw/what-is-transit-gateway.html`,
        ask: "d3-oth-19",
      },
      {
        title: "Which gateway?",
        text: [],
        rows: [
          ["Internet gateway", "In and out"],
          ["NAT gateway", "Out only"],
          ["VPC endpoint", "To AWS services, privately"],
          ["Transit Gateway", "Between many networks"],
        ],
        source: `${VPC}what-is-amazon-vpc.html`,
        sort: {
          prompt: "What do you need?",
          bins: ["Internet gateway", "NAT gateway", "VPC endpoint", "Transit Gateway"],
          items: [
            { text: "A web server that visitors open directly", bin: 0, why: "Traffic goes both ways." },
            { text: "A private server downloading patches from the internet", bin: 1, why: "Out, never in." },
            { text: "A private server saving files to S3, no internet allowed", bin: 2, why: "It never leaves AWS's network." },
            { text: "Forty VPCs and five offices that all talk to each other", bin: 3, why: "One hub instead of hundreds of links." },
            { text: "Block new connections from outside, allow them from inside", bin: 1, why: "That is what NAT does." },
            { text: "Reaching DynamoDB through a route, at no charge", bin: 2, why: "A gateway endpoint." },
          ],
        },
      },
    ],
    again: ["d3-net-06", "d3-net-05", "d3-net-19"],
    test: ["d3-net-01", "d3-net-08", "d3-net-09", "d3-net-20", "d3-net-35"],
  },
  {
    slug: "getting-in-and-around",
    day: 4,
    domain: 3,
    title: "Getting in and getting around",
    promise: "choose between a VPN and Direct Connect, and between CloudFront and Global Accelerator",
    lesson: "vpc-networking",
    cards: [
      {
        title: "A tunnel over the internet.",
        text: [
          "**AWS Site-to-Site VPN** joins your office network to AWS through an encrypted tunnel.",
          "It runs over the internet connection you already have, so it is quick and cheap to set up.",
        ],
        source: `${DOCS}vpn/latest/s2svpn/VPC_VPN.html`,
        ask: "d3-net-13",
      },
      {
        title: "Your own line to AWS.",
        text: [
          "**AWS Direct Connect** is a private line from your building. It skips the internet, so its speed is steady. It also takes longer to set up.",
          "It isn't encrypted. If you need that, run a VPN over it.",
        ],
        source: `${DOCS}whitepapers/latest/aws-vpc-connectivity-options/aws-direct-connect.html`,
        ask: "d3-net-11",
      },
      {
        title: "One laptop at a time.",
        text: [
          "**AWS Client VPN** lets a person at home reach private servers from their own laptop.",
          "Site-to-Site joins two networks. Client VPN joins one person.",
        ],
        source: `${DOCS}vpn/latest/clientvpn-admin/what-is.html`,
        ask: "d3-net-15",
      },
      {
        title: "Route 53 is the phone book.",
        text: [
          "People type names and computers need numbers. **Amazon Route 53** turns one into the other, which is called **DNS**.",
          "It also registers domain names and checks that your site is healthy.",
        ],
        source: `${DOCS}Route53/latest/DeveloperGuide/Welcome.html`,
        ask: "d3-net-21",
      },
      {
        title: "Route 53 can choose where to send people.",
        text: [],
        rows: [
          ["Latency", "To the Region that answers fastest"],
          ["Failover", "To the spare when the main site is down"],
          ["Geolocation", "By where the visitor is"],
          ["Weighted", "By the share you set"],
        ],
        source: `${DOCS}Route53/latest/DeveloperGuide/routing-policy.html`,
        ask: "d3-net-24",
      },
      {
        title: "CloudFront keeps copies nearby.",
        text: [
          "**Amazon CloudFront** saves copies of your pictures, videos, and pages in edge locations around the world.",
          "The first visitor in a city waits for the original. The next one gets the copy.",
        ],
        source: `${DOCS}AmazonCloudFront/latest/DeveloperGuide/Introduction.html`,
        ask: "d3-net-28",
      },
      {
        title: "Global Accelerator takes the fast road.",
        text: [
          "**AWS Global Accelerator** saves no copies. It gives your app fixed IP addresses and carries traffic over AWS's own network to the nearest healthy copy of the app.",
          "Think live games and calls, over TCP or UDP.",
        ],
        source: `${DOCS}global-accelerator/latest/dg/what-is-global-accelerator.html`,
        ask: "d3-net-31",
      },
    ],
    again: ["d3-net-16", "d3-net-23", "d3-net-33"],
    test: ["d3-net-17", "d3-net-22", "d3-net-26", "d3-net-34", "d3-net-32"],
  },
  {
    slug: "where-files-live",
    day: 4,
    domain: 3,
    title: "Where files live",
    promise: "pick an S3 storage class, and keep files from leaking or disappearing",
    lesson: "storage-on-aws",
    cards: [
      {
        title: "S3 keeps files in buckets.",
        text: [
          "**Amazon S3** stores each file as an **object** in a **bucket**, and you reach it by name over the web.",
          "It keeps copies in at least three zones and is built for eleven nines of durability: 99.999999999 percent.",
        ],
        source: `${S3}Welcome.html`,
        ask: "d3-storage-02",
      },
      {
        title: "Files you rarely open cost less to keep.",
        text: ["IA means infrequent access. You pay a little each time you read."],
        rows: [
          ["Standard", "Opened often"],
          ["Standard-IA", "Opened rarely, back in milliseconds"],
          ["One Zone-IA", "The same, in one zone. For copies you can remake."],
        ],
        source: `${S3}storage-class-intro.html`,
        ask: "d3-storage-28",
      },
      {
        title: "S3 Glacier is for the archive.",
        text: ["Every class is built for the same eleven nines."],
        rows: [
          ["Instant Retrieval", "Once a quarter, back in milliseconds"],
          ["Flexible Retrieval", "Once a year, back in minutes or hours"],
          ["Deep Archive", "The cheapest, back in hours"],
        ],
        source: `${S3}storage-class-intro.html`,
        ask: "d3-storage-30",
      },
      {
        title: "How often, and how fast?",
        text: ["Those two questions pick the class. How often will someone open it, and how long can they wait?"],
        source: `${S3}storage-class-intro.html`,
        sort: {
          prompt: "Which class is cheapest and still fits?",
          bins: ["Standard", "Standard-IA", "One Zone-IA", "Deep Archive"],
          items: [
            { text: "Pictures on a busy home page", bin: 0, why: "Opened all day." },
            { text: "Backups opened twice a year, needed at once", bin: 1, why: "Rare, but fast, and safe if a zone is lost." },
            { text: "Tax records kept for ten years, just in case", bin: 3, why: "Hours of waiting is fine." },
            { text: "Thumbnails you can make again from the originals", bin: 2, why: "Losing the zone wouldn't hurt." },
            { text: "Files an app reads every minute", bin: 0, why: "Reading fees would add up elsewhere." },
            { text: "A second copy of a backup kept somewhere else", bin: 2, why: "You still have the first one." },
          ],
        },
      },
      {
        title: "Let S3 move the files for you.",
        text: [
          "A **Lifecycle** rule moves files to cheaper classes as they get older, and deletes them at the end.",
          "No idea how often they'll be opened? **Intelligent-Tiering** watches and moves them, with no fee to read them.",
        ],
        source: `${S3}object-lifecycle-mgmt.html`,
        ask: "d3-storage-34",
      },
      {
        title: "Private until you say otherwise.",
        text: [
          "New buckets are private, and **Block Public Access** keeps them that way.",
          "**Versioning** keeps older copies, so a mistake can be undone. **Object Lock** stops anyone from deleting or changing a file for a set time.",
        ],
        source: `${S3}Welcome.html`,
        ask: "d3-storage-23",
      },
    ],
    again: ["d3-storage-29", "d3-storage-31", "d3-storage-37"],
    test: ["d3-storage-19", "d3-storage-25", "d3-storage-27", "d3-storage-32", "d3-storage-33"],
  },
  {
    slug: "disks-and-shared-folders",
    day: 4,
    domain: 3,
    title: "Disks and shared folders",
    promise: "tell object, block, and file storage apart, and pick the right one",
    lesson: "storage-on-aws",
    cards: [
      {
        title: "EBS is a server's hard drive.",
        text: [
          "**Amazon EBS** gives an EC2 server a disk, called a volume. The data stays when the server stops.",
          "By default it lives in one Availability Zone, and only servers in the same zone can use it.",
        ],
        source: `${DOCS}ebs/latest/userguide/ebs-volumes.html`,
        ask: "d3-storage-05",
      },
      {
        title: "A snapshot is a backup of the disk.",
        text: [
          "**Snapshots** are kept in S3. The first copies everything, and each later one saves only what changed.",
          "Make a new volume from a snapshot in any zone of the Region. That is how a disk moves.",
        ],
        source: `${DOCS}ebs/latest/userguide/ebs-snapshots.html`,
        ask: "d3-storage-09",
      },
      {
        title: "Instance store is scratch paper.",
        text: [
          "Some servers come with disks inside the host machine. They are for **temporary** data: stop the server and it is gone.",
          "They have no snapshots. Use them for caches, never for anything you need tomorrow.",
        ],
        source: `${EC2}instance-store-lifetime.html`,
        ask: "d3-storage-14",
      },
      {
        title: "A folder many servers open at once.",
        text: [],
        rows: [
          ["Amazon EFS", "Shared files for Linux. Grows by itself."],
          ["FSx for Windows", "Shared files for Windows, over SMB"],
          ["FSx for Lustre", "Very fast files for heavy computing"],
        ],
        source: "https://aws.amazon.com/fsx/",
        ask: "d3-db-08",
      },
      {
        title: "Your building's disk, AWS's space.",
        text: [
          "An old app in your building wants a disk nearby. **AWS Storage Gateway** gives it one.",
          "It keeps the data in use close to the app and stores the rest on AWS, where you never run out of room.",
        ],
        source: "https://aws.amazon.com/storagegateway/",
        ask: "d3-db-09",
      },
      {
        title: "One backup plan for everything.",
        text: [
          "**AWS Backup** lets you set, once, when copies are made and how long they are kept, across EBS, EFS, DynamoDB, RDS, and others.",
          "For whole servers that must be running again in minutes, use Elastic Disaster Recovery, even for servers in your own building.",
        ],
        source: `${DOCS}aws-backup/latest/devguide/whatisbackup.html`,
        ask: "d3-oth-15",
      },
      {
        title: "Object, block, or file?",
        text: [],
        rows: [
          ["Object", "Whole files by name: S3"],
          ["Block", "A disk for one server: EBS"],
          ["File", "A folder many servers share: EFS, FSx"],
        ],
        source: `${DOCS}ebs/latest/userguide/what-is-ebs.html`,
        sort: {
          prompt: "Which kind of storage?",
          bins: ["Object", "Block", "File"],
          items: [
            { text: "Holiday photos shared by a link", bin: 0, why: "Whole files, opened over the web." },
            { text: "The disk a database server writes to", bin: 1, why: "A drive for one server." },
            { text: "A folder twenty Linux servers edit", bin: 2, why: "Shared at the same time." },
            { text: "The drive a Windows server starts from", bin: 1, why: "Servers start from a block volume." },
            { text: "A data lake of log files", bin: 0, why: "S3 has no limit on how much you keep." },
            { text: "A Windows shared drive for the office", bin: 2, why: "FSx for Windows." },
          ],
        },
      },
    ],
    again: ["d3-storage-08", "d3-db-04", "d3-db-39"],
    test: ["d3-storage-04", "d3-storage-12", "d3-storage-16", "d3-db-07", "d3-oth-18"],
  },
];
