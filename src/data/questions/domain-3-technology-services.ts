import type { Question } from "../../lib/types";

// Includes the deployment models, which the exam guide puts in this domain.
export const domain3: Question[] = [
  {
    id: "d3-lambda-01",
    domain: 3,
    type: "single",
    topic: "Serverless compute",
    stem: "A team needs to run small pieces of code in response to events, such as a file landing in Amazon S3, without provisioning or managing any servers, and pay only while the code runs. Which service fits best?",
    options: [
      { id: "a", text: "AWS Lambda" },
      { id: "b", text: "Amazon EC2" },
      { id: "c", text: "AWS Elastic Beanstalk" },
      { id: "d", text: "Amazon ECS on EC2" },
    ],
    correct: ["a"],
    explanation:
      "Lambda runs event-driven code with no servers to manage and bills per request and compute time. Amazon EC2 is a virtual server you provision and manage, Amazon ECS on EC2 still leaves the instances for you to run, and Elastic Beanstalk provisions and exposes underlying EC2 resources rather than hiding the servers.",
    reference: {
      label: "AWS Lambda",
      url: "https://aws.amazon.com/lambda/",
    },
    lastVerified: "2026-07-29",
  },
  {
    id: "d3-rds-01",
    domain: 3,
    type: "single",
    topic: "Managed databases",
    stem: "A company wants a managed relational database that handles automated backups, patching, and Multi-AZ failover while it keeps using standard SQL. Which service should it choose?",
    options: [
      { id: "a", text: "Amazon DynamoDB" },
      { id: "b", text: "Amazon RDS" },
      { id: "c", text: "Amazon Athena" },
      { id: "d", text: "Amazon Redshift" },
    ],
    correct: ["b"],
    explanation:
      "Amazon RDS is a managed relational database that automates backups, patching, and Multi-AZ failover. DynamoDB is NoSQL, Athena queries data in S3 with SQL but is not a database engine, and Redshift is a data warehouse for analytics.",
    reference: {
      label: "Amazon RDS",
      url: "https://aws.amazon.com/rds/",
    },
    lastVerified: "2026-07-29",
  },
  {
    id: "d3-sqs-01",
    domain: 3,
    type: "single",
    topic: "Application integration",
    stem: "An application's front end produces work faster than the back end can process it during spikes. The team wants to decouple the tiers with a durable buffer that stores messages until the back end pulls them. Which service is designed for this?",
    options: [
      { id: "a", text: "Amazon SNS" },
      { id: "b", text: "Amazon SQS" },
      { id: "c", text: "Amazon CloudFront" },
      { id: "d", text: "Elastic Load Balancing" },
    ],
    correct: ["b"],
    explanation:
      "Amazon SQS is a durable message queue: producers send messages and consumers pull them when ready, which absorbs spikes and decouples tiers. Amazon SNS is publish/subscribe push that fans messages out to subscribers rather than holding them for a consumer to poll, CloudFront is a CDN, and a load balancer distributes requests but does not store them.",
    reference: {
      label: "Amazon SQS",
      url: "https://aws.amazon.com/sqs/",
    },
    lastVerified: "2026-07-29",
  },
  {
    id: "d1-concepts-06",
    domain: 3,
    type: "single",
    topic: "Cloud deployment models",
    stem: "A startup builds its entire application on AWS, with every component running on cloud services and nothing in a company data center. Which deployment model does this describe?",
    options: [
      { id: "a", text: "Cloud-based" },
      { id: "b", text: "Hybrid" },
      { id: "c", text: "On-premises (private cloud)" },
      { id: "d", text: "Colocation only" },
    ],
    correct: ["a"],
    explanation:
      "When every part of an application runs in the cloud, it is a cloud-based deployment. Hybrid connects cloud and non-cloud resources, on-premises runs in your own data center, and colocation is not one of the AWS deployment models.",
    reference: {
      label: "Types of cloud computing: deployment models",
      url: "https://docs.aws.amazon.com/whitepapers/latest/aws-overview/types-of-cloud-computing.html",
    },
    lastVerified: "2026-07-29",
  },
  {
    id: "d1-concepts-07",
    domain: 3,
    type: "single",
    topic: "Cloud deployment models",
    stem: "A bank keeps a legacy mainframe application in its own data center for regulatory reasons but connects it to new analytics services running on AWS. Which deployment model describes this arrangement?",
    options: [
      { id: "a", text: "Hybrid" },
      { id: "b", text: "Cloud (fully deployed in the cloud)" },
      { id: "c", text: "On-premises (private cloud)" },
      { id: "d", text: "Public-only" },
    ],
    correct: ["a"],
    explanation:
      "A hybrid deployment connects cloud resources with resources that are not in the cloud, most often in the company's own data center. A fully-cloud or fully-on-premises model would not span both, and public-only is not an AWS deployment model.",
    reference: {
      label: "Types of cloud computing: deployment models",
      url: "https://docs.aws.amazon.com/whitepapers/latest/aws-overview/types-of-cloud-computing.html",
    },
    lastVerified: "2026-07-29",
  },
  {
    id: "d1-concepts-08",
    domain: 3,
    type: "single",
    topic: "Cloud deployment models",
    stem: "An organization runs all of its workloads in its own data center, using virtualization and resource management tools to raise utilization, with no public cloud involved. AWS sometimes calls this model by which name?",
    options: [
      { id: "a", text: "Private cloud" },
      { id: "b", text: "Hybrid cloud" },
      { id: "c", text: "Fully cloud-based deployment" },
      { id: "d", text: "Serverless deployment" },
    ],
    correct: ["a"],
    explanation:
      "AWS calls the deployment of resources on-premises using virtualization and resource management tools the private cloud, and notes it is in most cases the same as legacy IT infrastructure. Hybrid spans cloud and non-cloud, a cloud-based deployment runs in the cloud, and serverless is an operating model rather than a deployment location.",
    reference: {
      label: "Types of cloud computing: deployment models",
      url: "https://docs.aws.amazon.com/whitepapers/latest/aws-overview/types-of-cloud-computing.html",
    },
    lastVerified: "2026-07-29",
  },
  {
    id: "d1-concepts-09",
    domain: 3,
    type: "single",
    topic: "Cloud deployment models",
    stem: "A company is migrating to AWS over two years. During the transition it must keep some applications running in its existing data center while moving others to the cloud, with the two environments connected. Which deployment model best supports this migration period?",
    options: [
      { id: "a", text: "Hybrid, which extends existing infrastructure into the cloud." },
      { id: "b", text: "On-premises (private cloud), virtualizing the existing data center." },
      { id: "c", text: "Cloud-based, with every application running fully in the cloud." },
      { id: "d", text: "Multi-Region, which spreads workloads across AWS Regions." },
    ],
    correct: ["a"],
    explanation:
      "Hybrid connects what a company already has to the cloud and lets it grow there, which fits a move in phases. An on-premises private cloud keeps everything in the data center and a cloud-based model runs every application fully in the cloud, so neither connects both environments during the transition, and multi-Region describes spreading workloads across AWS Regions rather than one of the cloud, hybrid, or on-premises deployment models.",
    reference: {
      label: "Types of cloud computing: deployment models",
      url: "https://docs.aws.amazon.com/whitepapers/latest/aws-overview/types-of-cloud-computing.html",
    },
    lastVerified: "2026-07-29",
  },
  {
    id: "d1-concepts-10",
    domain: 3,
    type: "single",
    topic: "Cloud deployment models",
    stem: "According to AWS, which statement about the on-premises (private cloud) deployment model is accurate?",
    options: [
      { id: "a", text: "It lacks many cloud benefits but is sometimes chosen for dedicated resources." },
      { id: "b", text: "It is the same as a hybrid deployment, connecting on-premises systems to the cloud." },
      { id: "c", text: "It runs entirely on AWS-managed hardware with no equipment in your data center." },
      { id: "d", text: "It removes upfront hardware spending because capacity is paid for as used." },
    ],
    correct: ["a"],
    explanation:
      "An on-premises deployment gives up many benefits of the cloud, but some companies choose it for dedicated resources. Hybrid is a separate model that connects cloud resources to existing non-cloud resources, on-premises runs on your own infrastructure rather than AWS-managed hardware, and paying only for what you consume instead of investing in data centers and servers up front is a benefit of cloud computing, not of on-premises deployment.",
    reference: {
      label: "Types of cloud computing: deployment models",
      url: "https://docs.aws.amazon.com/whitepapers/latest/aws-overview/types-of-cloud-computing.html",
    },
    lastVerified: "2026-07-29",
  },
  {
    id: "d1-concepts-11",
    domain: 3,
    type: "multi",
    topic: "Cloud deployment models",
    stem: "AWS describes several cloud computing deployment models. Which TWO of the following are AWS deployment models? (Choose two.)",
    options: [
      { id: "a", text: "Cloud" },
      { id: "b", text: "Hybrid" },
      { id: "c", text: "Serverless" },
      { id: "d", text: "Reserved" },
      { id: "e", text: "Elastic" },
    ],
    correct: ["a", "b"],
    distractorRationales: {
      c: "Serverless describes running workloads without managing servers, not one of the cloud, hybrid, or on-premises deployment models.",
      d: "Reserved is an EC2 purchase option for committed capacity, not a deployment model.",
      e: "Elastic describes scaling capacity with demand, not where an application is deployed.",
    },
    explanation:
      "Cloud and hybrid are two of the three deployment models. The third is on-premises, also called private cloud. Serverless describes running workloads without managing servers, reserved is a purchase option, and elastic describes scaling, none of which is a deployment model.",
    reference: {
      label: "Types of cloud computing: deployment models",
      url: "https://docs.aws.amazon.com/whitepapers/latest/aws-overview/types-of-cloud-computing.html",
    },
    lastVerified: "2026-07-29",
  },
  {
    id: "d1-concepts-12",
    domain: 3,
    type: "multi",
    topic: "Cloud deployment models",
    stem: "A retailer is deciding how to deploy. Which TWO scenarios are the strongest fit for a hybrid deployment? (Choose two.)",
    options: [
      { id: "a", text: "An application that keeps its data on premises and runs its analysis in the cloud." },
      { id: "b", text: "A company that is moving to AWS in stages and needs both sites connected." },
      { id: "c", text: "A new application with no existing infrastructure, built on cloud services." },
      { id: "d", text: "A workload that must run offline with no outside connection." },
      { id: "e", text: "A static marketing site with no servers of its own." },
    ],
    correct: ["a", "b"],
    explanation:
      "Hybrid connects cloud resources with existing non-cloud resources, so keeping sensitive data on-premises while processing in the cloud, and bridging a data center and the cloud during a migration, both fit. A greenfield app with no existing infrastructure suits a fully cloud deployment, a fully offline workload connects to nothing, and a serverless static site needs no hybrid link.",
    reference: {
      label: "Types of cloud computing: deployment models",
      url: "https://docs.aws.amazon.com/whitepapers/latest/aws-overview/types-of-cloud-computing.html",
    },
    lastVerified: "2026-07-29",
  },
  {
    id: "d1-concepts-13",
    domain: 3,
    type: "single",
    topic: "Cloud deployment models",
    stem: "A team with no existing servers wants the fastest path to launch a new product and plans to use only managed cloud services. Which deployment model fits this greenfield project best?",
    options: [
      { id: "a", text: "Cloud (fully deployed in the cloud)" },
      { id: "b", text: "On-premises (private cloud)" },
      { id: "c", text: "Hybrid" },
      { id: "d", text: "Colocation in a third-party data center" },
    ],
    correct: ["a"],
    explanation:
      "A cloud-based deployment runs all parts of the application in the cloud and suits a new project with no existing infrastructure that wants to use managed services. On-premises and colocation in a third-party data center both mean buying and running physical servers, and hybrid is for connecting the cloud to existing non-cloud resources, which this team does not have.",
    reference: {
      label: "Types of cloud computing: deployment models",
      url: "https://docs.aws.amazon.com/whitepapers/latest/aws-overview/types-of-cloud-computing.html",
    },
    lastVerified: "2026-07-29",
  },
  {
    id: "d1-concepts-30",
    domain: 3,
    type: "multi",
    topic: "Cloud deployment models",
    stem: "A hospital is choosing between deployment models. Which TWO statements about the on-premises (private cloud) model, in AWS terms, are correct? (Choose two.)",
    options: [
      { id: "a", text: "It runs resources on premises with virtualization tools." },
      { id: "b", text: "It can provide dedicated resources but lacks many cloud benefits." },
      { id: "c", text: "It runs each part of the application in the AWS Cloud." },
      { id: "d", text: "It connects cloud resources with resources that are not in the cloud." },
      { id: "e", text: "It has no upfront hardware cost." },
    ],
    correct: ["a", "b"],
    explanation:
      "An on-premises or private cloud deployment runs resources in your own data center with virtualization and resource management tools. AWS notes that it can provide dedicated resources but does not deliver many of the benefits of cloud computing. Running each part of the application in the AWS Cloud is a cloud-based deployment, and one that connects cloud resources with resources outside the cloud is hybrid. The company still buys the hardware, so the upfront cost stays.",
    reference: {
      label: "Types of cloud computing: deployment models",
      url: "https://docs.aws.amazon.com/whitepapers/latest/aws-overview/types-of-cloud-computing.html",
    },
    lastVerified: "2026-07-29",
  },
];
