import type { Question } from "../../lib/types";

// Services that belong to no larger topic. The exam asks which of them fits a need, so these
// questions do too.
export const domain3OtherServices: Question[] = [
  {
    id: "d3-oth-01",
    domain: 3,
    type: "single",
    topic: "Developer tools",
    stem: "A team wants its code compiled and its unit tests run automatically on AWS, and it does not want to look after any machines for that job. Which service does this?",
    options: [
      { id: "a", text: "AWS X-Ray" },
      { id: "b", text: "AWS CodeBuild" },
      { id: "c", text: "AWS CodePipeline" },
      { id: "d", text: "AWS CloudFormation" },
    ],
    correct: ["b"],
    explanation:
      "AWS CodeBuild is a managed build service: it compiles source code, runs the tests, and produces files that are ready to deploy. AWS CodePipeline runs a whole release from one stage to the next, and often calls CodeBuild for this step. AWS X-Ray traces requests through a running application, and AWS CloudFormation creates AWS resources from a template.",
    reference: {
      label: "What is AWS CodeBuild?",
      url: "https://docs.aws.amazon.com/codebuild/latest/userguide/welcome.html",
    },
    lastVerified: "2026-12-22",
  },
  {
    id: "d3-oth-02",
    domain: 3,
    type: "single",
    topic: "Developer tools",
    stem: "Each time developers change their code, a company wants the same stages to run in order: fetch the code, test it, wait for a manager to approve, and put it into production. Which service is made for this?",
    options: [
      { id: "a", text: "AWS CodePipeline" },
      { id: "b", text: "AWS CodeBuild" },
      { id: "c", text: "AWS Step Functions" },
      { id: "d", text: "AWS Systems Manager" },
    ],
    correct: ["a"],
    explanation:
      "AWS CodePipeline is the continuous delivery service: you describe the stages of a software release and it runs them on every change. AWS CodeBuild covers only the compile and test part. AWS Step Functions coordinates the steps of an application's own workflow rather than a software release, and AWS Systems Manager operates servers that are already running.",
    reference: {
      label: "What is AWS CodePipeline?",
      url: "https://docs.aws.amazon.com/codepipeline/latest/userguide/welcome.html",
    },
    lastVerified: "2026-12-22",
  },
  {
    id: "d3-oth-03",
    domain: 3,
    type: "multi",
    topic: "Developer tools",
    stem: "Which TWO pairings of a developer tool and its job are correct? (Choose two.)",
    options: [
      { id: "a", text: "AWS CodePipeline: store application logs" },
      { id: "b", text: "AWS X-Ray: find the slow part of a running application" },
      { id: "c", text: "AWS CodeBuild: set spending limits for developers" },
      { id: "d", text: "AWS CodeBuild: turn source code into files ready to deploy" },
      { id: "e", text: "AWS X-Ray: approve a release before it goes live" },
    ],
    correct: ["b", "d"],
    explanation:
      "AWS X-Ray follows requests through an application, so you can see which part is slow, and AWS CodeBuild compiles and tests source code and produces files that are ready to deploy. Storing application logs is a job for Amazon CloudWatch Logs, spending limits belong in AWS Budgets, and an approval step before a release goes live is part of AWS CodePipeline.",
    reference: {
      label: "What is AWS CodeBuild?",
      url: "https://docs.aws.amazon.com/codebuild/latest/userguide/welcome.html",
    },
    lastVerified: "2026-12-22",
  },
  {
    id: "d3-oth-04",
    domain: 3,
    type: "single",
    topic: "Business applications",
    stem: "An online shop wants to open a customer service phone line. Its staff will answer from home, and each caller should reach someone with the right skills. The shop does not want to buy phone equipment. Which service fits?",
    options: [
      { id: "a", text: "Amazon WorkSpaces" },
      { id: "b", text: "Amazon SNS" },
      { id: "c", text: "Amazon Connect" },
      { id: "d", text: "Amazon SES" },
    ],
    correct: ["c"],
    explanation:
      "Amazon Connect is a contact center in the cloud: it handles phone calls and chats and routes each customer to an agent. Amazon WorkSpaces would give the staff virtual desktops but no phone line, Amazon SNS sends notifications to subscribers, and Amazon SES sends and receives email.",
    reference: {
      label: "What is Connect Customer?",
      url: "https://docs.aws.amazon.com/connect/latest/adminguide/what-is-amazon-connect.html",
    },
    lastVerified: "2026-12-22",
  },
  {
    id: "d3-oth-05",
    domain: 3,
    type: "single",
    topic: "Business applications",
    stem: "After every purchase, a shop needs to send the buyer an order confirmation from its own domain, with its logo and layout. Which service fits best?",
    options: [
      { id: "a", text: "Amazon SNS" },
      { id: "b", text: "Amazon SQS" },
      { id: "c", text: "Amazon Connect" },
      { id: "d", text: "Amazon SES" },
    ],
    correct: ["d"],
    explanation:
      "Amazon SES (Simple Email Service) sends email from your own addresses and domains, including transactional messages such as order confirmations. Amazon SNS sends plain notifications to the subscribers of a topic, which suits alerts more than designed customer email. Amazon SQS is a queue that passes messages between parts of an application, and Amazon Connect runs a contact center.",
    reference: {
      label: "What is Amazon SES?",
      url: "https://docs.aws.amazon.com/ses/latest/dg/Welcome.html",
    },
    lastVerified: "2026-12-22",
  },
  {
    id: "d3-oth-06",
    domain: 3,
    type: "single",
    topic: "Business applications",
    stem: "An operations team wants a text message to reach its on-call engineers as soon as a CloudWatch alarm goes off. Which service delivers it?",
    options: [
      { id: "a", text: "Amazon SNS" },
      { id: "b", text: "Amazon SES" },
      { id: "c", text: "Amazon Connect" },
      { id: "d", text: "Amazon SQS" },
    ],
    correct: ["a"],
    explanation:
      "Amazon SNS pushes a notification to everyone subscribed to a topic, including by text message, and CloudWatch alarms can publish to a topic directly. Amazon SES sends email, Amazon Connect runs a contact center with agents, and Amazon SQS holds messages in a queue until an application collects them.",
    reference: {
      label: "What is Amazon SNS?",
      url: "https://docs.aws.amazon.com/sns/latest/dg/welcome.html",
    },
    lastVerified: "2026-12-22",
  },
  {
    id: "d3-oth-07",
    domain: 3,
    type: "single",
    topic: "End-user computing",
    stem: "A company is taking on 200 temporary staff for three months. Each of them needs a full Windows desktop, set up by the company, that they can reach from their own laptop. Which service provides this?",
    options: [
      { id: "a", text: "Amazon AppStream 2.0" },
      { id: "b", text: "Amazon WorkSpaces" },
      { id: "c", text: "Amazon WorkSpaces Secure Browser" },
      { id: "d", text: "AWS Outposts" },
    ],
    correct: ["b"],
    explanation:
      "Amazon WorkSpaces provides virtual desktops in the cloud, one for each person, and you can add or remove them as staff come and go. Amazon AppStream 2.0 streams single applications rather than a full desktop, Amazon WorkSpaces Secure Browser gives people only a browser, and AWS Outposts puts AWS hardware in a company's own building.",
    reference: {
      label: "What is Amazon WorkSpaces?",
      url: "https://docs.aws.amazon.com/workspaces/latest/adminguide/amazon-workspaces.html",
    },
    lastVerified: "2026-12-22",
  },
  {
    id: "d3-oth-08",
    domain: 3,
    type: "single",
    topic: "End-user computing",
    stem: "An engineering school wants students to use one demanding design program from a web browser. Nothing should be installed on their laptops, and they do not need anything else from the machine it runs on. Which service fits?",
    options: [
      { id: "a", text: "Amazon WorkSpaces" },
      { id: "b", text: "AWS Amplify" },
      { id: "c", text: "AWS Batch" },
      { id: "d", text: "Amazon AppStream 2.0" },
    ],
    correct: ["d"],
    explanation:
      "Amazon AppStream 2.0, which AWS now calls Amazon WorkSpaces Applications, runs a desktop program on AWS and streams it to the user's browser. Amazon WorkSpaces would give each student an entire virtual desktop, which is more than they need. AWS Amplify hosts web and mobile apps, and AWS Batch runs large batch jobs with no screen for a person to use.",
    reference: {
      label: "What Is Amazon WorkSpaces Applications? (formerly Amazon AppStream 2.0)",
      url: "https://docs.aws.amazon.com/appstream2/latest/developerguide/what-is-appstream.html",
    },
    lastVerified: "2026-12-22",
  },
  {
    id: "d3-oth-09",
    domain: 3,
    type: "single",
    topic: "End-user computing",
    stem: "Contractors at a bank use their own computers and need only two internal websites. The bank wants nothing left behind on those computers and sees no reason to hand out desktops or programs. Which service is the closest fit?",
    options: [
      { id: "a", text: "AWS Client VPN" },
      { id: "b", text: "Amazon WorkSpaces virtual desktops" },
      { id: "c", text: "Amazon WorkSpaces Secure Browser" },
      { id: "d", text: "Amazon AppStream 2.0" },
    ],
    correct: ["c"],
    explanation:
      "Amazon WorkSpaces Secure Browser runs a browser session on AWS and shows it to the user, so people can reach internal websites without the content staying on their device. AWS Client VPN connects the contractor's own computer to the network, so pages and files do reach it. Amazon WorkSpaces virtual desktops and the programs streamed by Amazon AppStream 2.0 would both work, but they hand out more than the bank needs.",
    reference: {
      label: "What is Amazon WorkSpaces Secure Browser?",
      url: "https://docs.aws.amazon.com/workspaces-web/latest/adminguide/what-is-workspaces-secure-browser.html",
    },
    lastVerified: "2026-12-22",
  },
  {
    id: "d3-oth-10",
    domain: 3,
    type: "single",
    topic: "Frontend web and mobile",
    stem: "A front-end developer has finished a web app in a Git repository. She wants it online, with user sign-in, and has no wish to set up servers. Which service is made for this?",
    options: [
      { id: "a", text: "AWS Amplify" },
      { id: "b", text: "Amazon EC2" },
      { id: "c", text: "AWS CloudFormation" },
      { id: "d", text: "Amazon API Gateway" },
    ],
    correct: ["a"],
    explanation:
      "AWS Amplify builds and hosts web and mobile apps from a Git repository and can add user sign-in and a database. Amazon EC2 would leave her running the servers herself, AWS CloudFormation describes infrastructure in templates, and Amazon API Gateway publishes APIs but does not host a front end.",
    reference: {
      label: "Welcome to AWS Amplify",
      url: "https://docs.aws.amazon.com/amplify/latest/userguide/welcome.html",
    },
    lastVerified: "2026-12-22",
  },
  {
    id: "d3-oth-11",
    domain: 3,
    type: "single",
    topic: "IoT services",
    stem: "A delivery company is fitting 10,000 trucks with sensors that report location and temperature every minute. Which service lets the sensors connect to AWS securely and send in their readings?",
    options: [
      { id: "a", text: "AWS Direct Connect" },
      { id: "b", text: "AWS IoT Core" },
      { id: "c", text: "Amazon SQS" },
      { id: "d", text: "AWS Transit Gateway" },
    ],
    correct: ["b"],
    explanation:
      "AWS IoT Core connects devices to AWS, receives the messages they send, and passes them on to other AWS services. AWS Direct Connect is a private line between a company's network and AWS, Amazon SQS queues messages between parts of an application and does not manage devices, and AWS Transit Gateway joins VPCs and company networks.",
    reference: {
      label: "What is AWS IoT?",
      url: "https://docs.aws.amazon.com/iot/latest/developerguide/what-is-aws-iot.html",
    },
    lastVerified: "2026-12-22",
  },
  {
    id: "d3-oth-12",
    domain: 3,
    type: "single",
    topic: "IoT services",
    stem: "What is AWS IoT Core used for?",
    options: [
      { id: "a", text: "Running AWS hardware inside a customer's own building" },
      { id: "b", text: "Drawing dashboards from a company's sales data" },
      { id: "c", text: "Linking an office network to AWS over a private line" },
      { id: "d", text: "Connecting devices to the cloud and routing their messages" },
    ],
    correct: ["d"],
    explanation:
      "AWS IoT Core connects devices such as sensors and machines to AWS and routes the messages they send to other services. Running AWS hardware in your own building is AWS Outposts, drawing dashboards from business data is Amazon Quick, and a private line from an office network is AWS Direct Connect.",
    reference: {
      label: "What is AWS IoT?",
      url: "https://docs.aws.amazon.com/iot/latest/developerguide/what-is-aws-iot.html",
    },
    lastVerified: "2026-12-22",
  },
  {
    id: "d3-oth-13",
    domain: 3,
    type: "multi",
    topic: "Match service to use case",
    stem: "A project team has listed what it needs. Which TWO pairings are correct? (Choose two.)",
    options: [
      { id: "a", text: "Email customers from our own domain: Amazon SQS" },
      { id: "b", text: "A phone line with agents, run in the cloud: Amazon Connect" },
      { id: "c", text: "Collect readings from factory sensors: AWS Amplify" },
      { id: "d", text: "Let staff use one Windows program in a browser: Amazon AppStream 2.0" },
      { id: "e", text: "Run the stages of every software release: Amazon WorkSpaces" },
    ],
    correct: ["b", "d"],
    explanation:
      "Amazon Connect is the cloud contact center, and Amazon AppStream 2.0 streams a single desktop program to a browser. Email to customers from your own domain is Amazon SES rather than Amazon SQS, readings from factory sensors arrive through AWS IoT Core rather than AWS Amplify, and the stages of a software release are run by AWS CodePipeline rather than Amazon WorkSpaces.",
    reference: {
      label: "What is Connect Customer?",
      url: "https://docs.aws.amazon.com/connect/latest/adminguide/what-is-amazon-connect.html",
    },
    lastVerified: "2026-12-22",
  },
  {
    id: "d3-oth-14",
    domain: 3,
    type: "single",
    topic: "Analytics services to use cases",
    stem: "An online store wants shoppers to find products by typing any words from the description. Its engineers want the same managed service to look through application logs in near real time. Which service fits?",
    options: [
      { id: "a", text: "Amazon Redshift" },
      { id: "b", text: "Amazon Comprehend" },
      { id: "c", text: "Amazon OpenSearch Service" },
      { id: "d", text: "AWS Glue" },
    ],
    correct: ["c"],
    explanation:
      "Amazon OpenSearch Service runs managed OpenSearch clusters, a search and analytics engine used for full-text search and log analysis. Amazon Redshift is a data warehouse for SQL reports, Amazon Comprehend finds meaning such as sentiment in text, and AWS Glue prepares and moves data.",
    reference: {
      label: "What is Amazon OpenSearch Service?",
      url: "https://docs.aws.amazon.com/opensearch-service/latest/developerguide/what-is.html",
    },
    lastVerified: "2026-12-22",
  },
  {
    id: "d3-oth-15",
    domain: 3,
    type: "single",
    topic: "AWS Backup",
    stem: "A company keeps data in Amazon EBS, Amazon EFS, and Amazon DynamoDB. It wants to set, once, when copies of all three are taken and how long they are kept. Which service fits?",
    options: [
      { id: "a", text: "AWS Storage Gateway" },
      { id: "b", text: "AWS Backup" },
      { id: "c", text: "Amazon S3 Lifecycle" },
      { id: "d", text: "AWS Elastic Disaster Recovery" },
    ],
    correct: ["b"],
    explanation:
      "AWS Backup manages and automates backups across AWS services from one place, using a plan that says when to take them and how long to keep them. AWS Storage Gateway connects on-premises applications to AWS storage, Amazon S3 Lifecycle rules act only on objects in S3 buckets, and AWS Elastic Disaster Recovery copies whole servers so they can be started again on AWS.",
    reference: {
      label: "What is AWS Backup?",
      url: "https://docs.aws.amazon.com/aws-backup/latest/devguide/whatisbackup.html",
    },
    lastVerified: "2026-12-22",
  },
  {
    id: "d3-oth-16",
    domain: 3,
    type: "single",
    topic: "AWS Backup",
    stem: "In AWS Backup, what does a backup plan set out?",
    options: [
      { id: "a", text: "When backups run and how long they are kept" },
      { id: "b", text: "Which users may open files in a shared folder" },
      { id: "c", text: "How requests are shared among healthy servers" },
      { id: "d", text: "Which purchase option gives the lowest price" },
    ],
    correct: ["a"],
    explanation:
      "A backup plan is a policy that sets when and how your resources are backed up and how long the backups are kept. Who may open files is decided by permissions, sharing requests among healthy servers is the work of a load balancer, and choosing a purchase option is a pricing decision that has nothing to do with backups.",
    reference: {
      label: "AWS Backup: backup plans",
      url: "https://docs.aws.amazon.com/aws-backup/latest/devguide/about-backup-plans.html",
    },
    lastVerified: "2026-12-22",
  },
  {
    id: "d3-oth-17",
    domain: 3,
    type: "single",
    topic: "AWS Elastic Disaster Recovery",
    stem: "A company runs its order system on servers in its own building. If the building loses power, it wants those servers running on AWS within minutes, with data that is almost up to date. Which service fits best?",
    options: [
      { id: "a", text: "AWS Backup" },
      { id: "b", text: "AWS Storage Gateway" },
      { id: "c", text: "AWS Application Migration Service" },
      { id: "d", text: "AWS Elastic Disaster Recovery" },
    ],
    correct: ["d"],
    explanation:
      "AWS Elastic Disaster Recovery keeps replicating servers into a low-cost staging area in your AWS account and can launch them on AWS within minutes. AWS Backup restores data from scheduled copies, so the servers would come back later and with older data. AWS Storage Gateway gives on-premises applications access to cloud storage. AWS Application Migration Service also copies servers into AWS, but for moving them there once, not for recovering from a failure.",
    reference: {
      label: "What is Elastic Disaster Recovery?",
      url: "https://docs.aws.amazon.com/drs/latest/userguide/what-is-drs.html",
    },
    lastVerified: "2026-12-22",
  },
  {
    id: "d3-oth-18",
    domain: 3,
    type: "multi",
    topic: "AWS Backup",
    stem: "Which TWO statements about protecting data and servers on AWS are correct? (Choose two.)",
    options: [
      { id: "a", text: "AWS Backup needs a separate script for each AWS service" },
      { id: "b", text: "AWS Elastic Disaster Recovery works for databases but not for servers" },
      { id: "c", text: "One plan in AWS Backup can cover several AWS services" },
      { id: "d", text: "AWS Backup sends users to another Region when a server fails" },
      { id: "e", text: "AWS Elastic Disaster Recovery can protect servers in a company's own building" },
    ],
    correct: ["c", "e"],
    explanation:
      "One backup plan can cover resources from several AWS services, and AWS Elastic Disaster Recovery can protect servers that run on premises as well as in the cloud. AWS Backup exists so that you do not need a script for each service. Elastic Disaster Recovery protects whole servers, not only databases, and sending users to another Region after a failure is a job for Amazon Route 53.",
    reference: {
      label: "What is Elastic Disaster Recovery?",
      url: "https://docs.aws.amazon.com/drs/latest/userguide/what-is-drs.html",
    },
    lastVerified: "2026-12-22",
  },
  {
    id: "d3-oth-19",
    domain: 3,
    type: "single",
    topic: "AWS Transit Gateway",
    stem: "A company has 30 VPCs and four offices, and all of them need to reach one another. It wants one central place to connect them, not a separate link for every pair. Which service provides this?",
    options: [
      { id: "a", text: "NAT gateway" },
      { id: "b", text: "AWS PrivateLink" },
      { id: "c", text: "AWS Transit Gateway" },
      { id: "d", text: "Amazon Route 53" },
    ],
    correct: ["c"],
    explanation:
      "AWS Transit Gateway is a hub: each VPC and each office connection attaches to it once, and it routes traffic between them. A NAT gateway lets private instances reach the internet, AWS PrivateLink gives private access to a particular service, and Amazon Route 53 translates domain names into addresses.",
    reference: {
      label: "What is AWS Transit Gateway for Amazon VPC?",
      url: "https://docs.aws.amazon.com/vpc/latest/tgw/what-is-transit-gateway.html",
    },
    lastVerified: "2026-12-22",
  },
  {
    id: "d3-oth-20",
    domain: 3,
    type: "single",
    topic: "Database migration",
    stem: "A company is moving an Oracle database to Amazon Aurora PostgreSQL. What rewrites the table definitions so that they suit the new engine?",
    options: [
      { id: "a", text: "AWS Schema Conversion Tool" },
      { id: "b", text: "AWS Application Migration Service" },
      { id: "c", text: "Amazon Athena" },
      { id: "d", text: "AWS Application Discovery Service" },
    ],
    correct: ["a"],
    explanation:
      "AWS Schema Conversion Tool converts a database schema from one engine to another, here from Oracle to PostgreSQL. AWS Application Migration Service moves whole servers without changing them, Amazon Athena runs SQL queries on files in S3, and AWS Application Discovery Service collects information about on-premises servers before a migration.",
    reference: {
      label: "What is the AWS Schema Conversion Tool?",
      url: "https://docs.aws.amazon.com/SchemaConversionTool/latest/userguide/CHAP_Welcome.html",
    },
    lastVerified: "2026-12-22",
  },
  {
    id: "d3-oth-21",
    domain: 3,
    type: "single",
    topic: "Database migration",
    stem: "A company is moving a MySQL database to Amazon RDS for MySQL and needs it to stay in use during the move. What does it need?",
    options: [
      { id: "a", text: "AWS SCT, then AWS DMS" },
      { id: "b", text: "AWS DMS on its own" },
      { id: "c", text: "AWS SCT on its own" },
      { id: "d", text: "AWS Glue, then Amazon Athena" },
    ],
    correct: ["b"],
    explanation:
      "The engine is MySQL on both sides, so there is no schema to convert, and AWS DMS can copy the data and keep replicating changes while the source stays in use. AWS SCT is needed only when the two engines are different, and on its own it does not move the data. AWS Glue and Amazon Athena are analytics services, not a way to migrate a live database.",
    reference: {
      label: "What is AWS Database Migration Service?",
      url: "https://docs.aws.amazon.com/dms/latest/userguide/Welcome.html",
    },
    lastVerified: "2026-12-22",
  },
  {
    id: "d3-oth-22",
    domain: 3,
    type: "single",
    topic: "Infrastructure as code",
    stem: "A team must set up the same environment in six Regions and rebuild it every quarter. Which way of working fits best?",
    options: [
      { id: "a", text: "Follow a written checklist in the console for each Region" },
      { id: "b", text: "Ask AWS Support to create the environment each time" },
      { id: "c", text: "Build it by hand once and copy the settings from screenshots" },
      { id: "d", text: "Describe it in a CloudFormation template and deploy that" },
    ],
    correct: ["d"],
    explanation:
      "Work that repeats should be a repeatable process. A CloudFormation template describes the environment once, and each deployment comes out the same. A written checklist or screenshots still rely on someone clicking correctly every time, and AWS Support answers cases and does not create environments for customers.",
    reference: {
      label: "What is AWS CloudFormation?",
      url: "https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/Welcome.html",
    },
    lastVerified: "2026-12-22",
  },
  {
    id: "d3-oth-23",
    domain: 3,
    type: "single",
    topic: "Ways to access AWS",
    stem: "An engineer wants to look at one S3 bucket and change a single setting, just this once. Which way of working makes the most sense?",
    options: [
      { id: "a", text: "A CloudFormation template" },
      { id: "b", text: "A program written with an AWS SDK" },
      { id: "c", text: "The AWS Management Console" },
      { id: "d", text: "A new stage in AWS CodePipeline" },
    ],
    correct: ["c"],
    explanation:
      "For a one-time change, the AWS Management Console is the quickest route: sign in, open the bucket, change the setting. A CloudFormation template, a program written with an SDK, and a CodePipeline stage all take time to prepare, and that pays off only when the work will be repeated.",
    reference: {
      label: "Accessing AWS services",
      url: "https://docs.aws.amazon.com/whitepapers/latest/aws-overview/accessing-aws-services.html",
    },
    lastVerified: "2026-12-22",
  },
  {
    id: "d3-oth-24",
    domain: 3,
    type: "single",
    topic: "AWS Systems Manager",
    stem: "A company has 400 servers, some on AWS and some in its own building. It wants to install security patches on all of them from one place. Which service does this?",
    options: [
      { id: "a", text: "AWS Systems Manager" },
      { id: "b", text: "Amazon Inspector" },
      { id: "c", text: "AWS CloudTrail" },
      { id: "d", text: "AWS Application Migration Service" },
    ],
    correct: ["a"],
    explanation:
      "AWS Systems Manager views and operates servers on AWS and on premises from one place, and installing patches is one of its jobs. Amazon Inspector finds servers with known vulnerabilities but does not patch them, AWS CloudTrail records API activity, and AWS Application Migration Service moves servers to AWS.",
    reference: {
      label: "What is AWS Systems Manager?",
      url: "https://docs.aws.amazon.com/systems-manager/latest/userguide/what-is-systems-manager.html",
    },
    lastVerified: "2026-12-22",
  },
  {
    id: "d3-oth-25",
    domain: 3,
    type: "single",
    topic: "Service Quotas",
    stem: "A team cannot launch any more EC2 instances, because its account has reached a limit that AWS sets. Where can it see that limit and ask for a higher one?",
    options: [
      { id: "a", text: "AWS License Manager" },
      { id: "b", text: "Service Quotas" },
      { id: "c", text: "AWS Budgets" },
      { id: "d", text: "AWS Compute Optimizer" },
    ],
    correct: ["b"],
    explanation:
      "Service Quotas lists the limits AWS sets on your account, service by service, and is where you request an increase. AWS License Manager tracks software licenses, AWS Budgets warns you about spending, and AWS Compute Optimizer recommends better sizes for resources you already run.",
    reference: {
      label: "What is Service Quotas?",
      url: "https://docs.aws.amazon.com/servicequotas/latest/userguide/intro.html",
    },
    lastVerified: "2026-12-22",
  },
];
