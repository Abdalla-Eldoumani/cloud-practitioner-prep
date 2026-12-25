import type { Run } from "@/lib/types";

const DOCS = "https://docs.aws.amazon.com/";
const AWS = "https://aws.amazon.com/";
const RDS = `${DOCS}AmazonRDS/latest/UserGuide/`;

export const DAY_5: Run[] = [
  {
    slug: "pick-the-database",
    day: 5,
    domain: 3,
    title: "Pick the database",
    promise: "match RDS, Aurora, DynamoDB, ElastiCache, Redshift, and Neptune to a job",
    lesson: "databases-on-aws",
    cards: [
      {
        title: "Let AWS look after the database.",
        text: [
          "You can install a database on EC2 yourself. Then patching, backups, and repairs are your job.",
          "A **managed** database hands that work to AWS. You keep the interesting part: your tables and your questions.",
        ],
        source: `${AWS}rds/`,
        ask: "d3-db-15",
      },
      {
        title: "Tables that belong together: RDS.",
        text: [
          "A **relational** database keeps data in tables with fixed columns, and joins them with SQL. Think customers and their orders.",
          "**Amazon RDS** runs the ones you know: MySQL, PostgreSQL, Oracle, SQL Server, and more.",
        ],
        source: `${AWS}rds/`,
        ask: "d3-db-13",
      },
      {
        title: "Aurora is the one AWS built.",
        text: [
          "**Amazon Aurora** is a relational database made by AWS. Apps written for MySQL or PostgreSQL work with it.",
          "It is faster than the standard versions and built to stay up.",
        ],
        source: `${AWS}rds/aurora/`,
        ask: "d3-db-20",
      },
      {
        title: "A key goes in, a record comes out: DynamoDB.",
        text: [
          "**Amazon DynamoDB** is **NoSQL**: no fixed columns and no joins. You give it a key and get the record back in milliseconds, with ten users or ten million.",
          "It is serverless, so there is nothing to size.",
        ],
        source: `${DOCS}amazondynamodb/latest/developerguide/Introduction.html`,
        ask: "d3-db-38",
      },
      {
        title: "Four for special jobs.",
        text: [],
        rows: [
          ["ElastiCache", "Keeps popular data in memory, in front of another database"],
          ["Redshift", "A warehouse for big reports"],
          ["Neptune", "Who is connected to whom"],
          ["DocumentDB", "Runs MongoDB apps"],
        ],
        source: `${AWS}neptune/`,
        ask: "d3-db-25",
      },
      {
        title: "Which database?",
        text: ["Ask what the app does all day: joins, simple lookups, repeated reads, or huge reports."],
        source: `${AWS}products/databases/`,
        sort: {
          prompt: "Which one fits?",
          bins: ["RDS or Aurora", "DynamoDB", "ElastiCache", "Redshift"],
          items: [
            { text: "Orders joined to customers with SQL", bin: 0, why: "Related tables." },
            { text: "Shopping carts for ten million visitors", bin: 1, why: "Simple lookups at any size." },
            { text: "The same product page read a thousand times a minute", bin: 2, why: "Keep it in memory." },
            { text: "Five years of sales, compared by country", bin: 3, why: "A big report over old data." },
            { text: "An old PostgreSQL app that should stay as it is", bin: 0, why: "Same engine, managed by AWS." },
            { text: "Game scores saved by player ID", bin: 1, why: "One key, one record." },
          ],
        },
      },
    ],
    again: ["d3-db-24", "d3-db-29", "d3-db-35"],
    test: ["d3-db-30", "d3-db-31", "d3-db-23", "d3-db-27", "d3-db-28"],
  },
  {
    slug: "keeping-a-database-up",
    day: 5,
    domain: 3,
    title: "Keeping a database up, and moving one",
    promise: "tell Multi-AZ from read replicas, and move a database to AWS",
    lesson: "databases-on-aws",
    cards: [
      {
        title: "A spare in another zone: Multi-AZ.",
        text: [
          "RDS **Multi-AZ** keeps a second copy in another Availability Zone, updated at the same moment as the first. If the first one fails, RDS switches over by itself.",
          "Until then the spare just waits. It answers no queries.",
        ],
        source: `${RDS}Concepts.MultiAZSingleStandby.html`,
        ask: "d1-resil-16",
      },
      {
        title: "Extra copies for reading: read replicas.",
        text: [
          "Reports are slowing the database down? A **read replica** is a copy that answers read-only queries, so the main database has less to do.",
          "Multi-AZ is for failures. Read replicas are for busy days.",
        ],
        source: `${RDS}USER_ReadRepl.html`,
        ask: "d3-db-17",
      },
      {
        title: "Multi-AZ or read replica?",
        text: [],
        rows: [
          ["Multi-AZ", "Stays up. The spare waits."],
          ["Read replica", "Goes faster. The copy works."],
        ],
        source: `${RDS}Concepts.MultiAZ.html`,
        sort: {
          prompt: "Which one is it?",
          bins: ["Multi-AZ", "Read replica"],
          items: [
            { text: "The database must survive losing a zone", bin: 0, why: "The spare takes over." },
            { text: "Monthly reports slow down the shop", bin: 1, why: "Send the reports to a copy." },
            { text: "The copy answers no queries", bin: 0, why: "It waits for a failure." },
            { text: "Ten times more reads than writes", bin: 1, why: "More copies, more reading." },
            { text: "Switches over without anyone waking up", bin: 0, why: "Failover is automatic." },
          ],
        },
      },
      {
        title: "Backups happen without you.",
        text: [
          "RDS backs up your database every day by itself and keeps the copies for as many days as you choose.",
          "You can bring the database back as it was at a moment you pick, such as just before a bad change.",
        ],
        source: `${RDS}USER_WorkingWithAutomatedBackups.html`,
        ask: "d3-db-19",
      },
      {
        title: "One table, several Regions.",
        text: [
          "DynamoDB **global tables** keep the same table in every Region you choose. People read and write in the Region nearest to them.",
          "If one Region has trouble, the others carry on.",
        ],
        source: `${DOCS}amazondynamodb/latest/developerguide/Introduction.html`,
        ask: "d3-db-32",
      },
      {
        title: "Move it while people are using it.",
        text: [
          "**AWS Database Migration Service** (DMS) copies a database to AWS while the old one stays in use. You switch over when the copy has caught up.",
        ],
        source: `${AWS}dms/`,
        ask: "d4-supportmig-29",
      },
      {
        title: "A new engine needs a translation first.",
        text: [
          "Oracle to PostgreSQL? The table definitions must be rewritten. The **AWS Schema Conversion Tool** does it, and DMS can convert them too.",
          "MySQL to MySQL? Nothing to translate. DMS alone is enough.",
        ],
        source: `${DOCS}SchemaConversionTool/latest/userguide/CHAP_Welcome.html`,
        ask: "d3-oth-20",
      },
    ],
    again: ["d1-resil-17", "d3-db-18", "d3-oth-21"],
    test: ["d3-db-41", "d1-mig-05", "d3-db-34", "d1-resil-35", "d3-rds-01"],
  },
  {
    slug: "passing-messages",
    day: 5,
    domain: 3,
    title: "Passing messages",
    promise: "choose between SQS, SNS, EventBridge, Step Functions, and API Gateway",
    lesson: "messaging-and-integration",
    cards: [
      {
        title: "SQS is a waiting line.",
        text: ["**Amazon SQS** holds messages until someone is ready for them, so a rush of orders waits and none get lost. The two sides are **decoupled**."],
        rows: [
          ["Standard queue", "Almost no speed limit, order not promised"],
          ["FIFO queue", "In order, each one once"],
        ],
        source: `${DOCS}AWSSimpleQueueService/latest/SQSDeveloperGuide/sqs-queue-types.html`,
        ask: "d3-integ-01",
      },
      {
        title: "SNS tells everyone at once.",
        text: [
          "**Amazon SNS** takes one message and pushes it to every subscriber: email, text message, a function, or a queue.",
          "Put a queue behind each subscriber and each one can work at its own pace.",
        ],
        source: `${DOCS}sns/latest/dg/welcome.html`,
        ask: "d3-integ-03",
      },
      {
        title: "EventBridge sorts events by rule.",
        text: [
          "Something happened: a new order, a finished backup, an alert from another company's software.",
          "**Amazon EventBridge** reads each event and sends it where your **rules** say.",
        ],
        source: `${DOCS}eventbridge/latest/userguide/eb-what-is.html`,
        ask: "d3-integ-11",
      },
      {
        title: "Step Functions runs the steps in order.",
        text: [
          "Check the form, wait for a manager, then do one thing or another.",
          "**AWS Step Functions** runs work that has steps, waiting, and choices, and keeps track of where each one is.",
        ],
        source: `${DOCS}step-functions/latest/dg/welcome.html`,
        ask: "d3-integ-30",
      },
      {
        title: "API Gateway is the front door.",
        text: [
          "Phone apps and websites reach your code through an **API**.",
          "**Amazon API Gateway** publishes that API, protects it, and watches it. Behind the door there is often a Lambda function.",
        ],
        source: `${DOCS}apigateway/latest/developerguide/welcome.html`,
        ask: "d3-integ-15",
      },
      {
        title: "An alert, a letter, or a phone call.",
        text: [],
        rows: [
          ["Amazon SNS", "A short alert to people who signed up"],
          ["Amazon SES", "Real email to customers, from your domain"],
          ["Amazon Connect", "A phone line, with staff who answer"],
        ],
        source: `${DOCS}ses/latest/dg/Welcome.html`,
        ask: "d3-oth-05",
      },
      {
        title: "Queue, broadcast, sort, or steps?",
        text: ["Look for how many receivers there are, and whether the order of the work matters."],
        source: `${DOCS}step-functions/latest/dg/welcome.html`,
        sort: {
          prompt: "Which service is it?",
          bins: ["SQS", "SNS", "EventBridge", "Step Functions"],
          items: [
            { text: "Orders wait until a worker is free", bin: 0, why: "A line that nothing falls out of." },
            { text: "One message to email, text, and a function together", bin: 1, why: "One sender, many receivers." },
            { text: "When a backup fails, start this. When it works, start that.", bin: 2, why: "A rule for each event." },
            { text: "Approve, then pay, then ship, with a wait in between", bin: 3, why: "Steps in order." },
            { text: "Payments handled one by one, in the order they arrived", bin: 0, why: "A FIFO queue." },
            { text: "Send events from another company's software to the right place", bin: 2, why: "It accepts events from outside AWS." },
          ],
        },
      },
    ],
    again: ["d3-integ-06", "d3-integ-08", "d3-oth-04"],
    test: ["d3-integ-07", "d3-integ-34", "d3-integ-31", "d3-integ-36", "d3-integ-09"],
  },
  {
    slug: "the-ai-shelf",
    day: 5,
    domain: 3,
    title: "The AI shelf",
    promise: "match every AI service on the exam to one job",
    lesson: "ai-ml-and-analytics",
    cards: [
      {
        title: "Listen, speak, translate.",
        text: [],
        rows: [
          ["Transcribe", "Speech becomes text"],
          ["Polly", "Text becomes speech"],
          ["Translate", "One language becomes another"],
        ],
        source: `${AWS}transcribe/`,
        ask: "d3-aiml-05",
      },
      {
        title: "Look, copy down, understand.",
        text: [],
        rows: [
          ["Rekognition", "Pictures and video: faces, objects, unsafe images"],
          ["Textract", "Scanned pages: text, handwriting, forms, tables"],
          ["Comprehend", "Meaning of a text: mood, names, places"],
        ],
        source: `${AWS}textract/`,
        ask: "d3-aiml-08",
      },
      {
        title: "Lex talks back.",
        text: [
          "**Amazon Lex** builds chatbots. It understands what people say or type, and answers.",
          "Clue words: **chatbot**, **conversation**, **voice and text**.",
        ],
        source: `${AWS}lex/`,
        ask: "d3-aiml-07",
      },
      {
        title: "Build your own model with SageMaker AI.",
        text: [
          "The services so far are ready-made. Sometimes you need a model trained on your own data.",
          "**Amazon SageMaker AI** is where a data team prepares data, trains a model, and puts it to work.",
        ],
        source: `${DOCS}sagemaker/latest/dg/whatis.html`,
        ask: "d3-aiml-01",
      },
      {
        title: "Bedrock lends you the big models.",
        text: [
          "**Amazon Bedrock** gives your app the large models of several companies through one service, with nothing to host.",
          "**Bedrock Guardrails** block harmful questions and answers.",
        ],
        source: `${AWS}bedrock/`,
        ask: "d3-aiml-09",
      },
      {
        title: "Amazon Q is an assistant you can use today.",
        text: [],
        rows: [
          ["Q Developer", "Helps write and fix code, and run things on AWS"],
          ["Q Business", "Answers from your company's own documents"],
        ],
        source: `${AWS}q/`,
        ask: "d3-aiml-11",
      },
      {
        title: "Which sense does the job need?",
        text: ["Eyes, a reader, understanding, or a conversation. Find the verb in the question."],
        source: `${AWS}comprehend/`,
        sort: {
          prompt: "Which service?",
          bins: ["Rekognition", "Textract", "Comprehend", "Lex"],
          items: [
            { text: "Is there a dog in this photo?", bin: 0, why: "Looking at pictures." },
            { text: "Pull the totals from a stack of scanned receipts", bin: 1, why: "Reading documents." },
            { text: "Are these reviews happy or angry?", bin: 2, why: "Understanding the mood of a text." },
            { text: "A bot that books appointments", bin: 3, why: "A conversation." },
            { text: "Block unsafe pictures people upload", bin: 0, why: "It flags unsafe images." },
            { text: "Find the names of people and places in an article", bin: 2, why: "Meaning, not letters." },
            { text: "Copy handwriting off a paper form", bin: 1, why: "It reads handwriting." },
          ],
        },
      },
    ],
    again: ["d3-aiml-25", "d3-aiml-03", "d3-aiml-04"],
    test: ["d3-aiml-29", "d3-aiml-37", "d3-aiml-34", "d3-aiml-10", "d3-aiml-33"],
  },
  {
    slug: "the-data-shelf",
    day: 5,
    domain: 3,
    title: "The data shelf",
    promise: "choose between Athena, Redshift, Glue, Kinesis, EMR, OpenSearch, and Quick",
    lesson: "ai-ml-and-analytics",
    cards: [
      {
        title: "Athena asks questions of files in S3.",
        text: [
          "Leave the files where they are, write SQL, get an answer.",
          "**Amazon Athena** has no server to run and nothing to load. You pay for the queries you run.",
        ],
        source: `${AWS}athena/`,
        ask: "d3-aiml-26",
      },
      {
        title: "Redshift is for heavy reports, every day.",
        text: [
          "**Amazon Redshift** is a **data warehouse**: years of data from the whole company in one place, built for big queries that run all the time.",
          "A question now and then is Athena. The daily grind is Redshift.",
        ],
        source: `${AWS}redshift/`,
        ask: "d3-aiml-28",
      },
      {
        title: "Glue gets the data ready.",
        text: [
          "Data arrives messy. **AWS Glue** takes it out, cleans it, and moves it, which is called **ETL**. It is serverless.",
          "Its **Data Catalog** lists what you have and where it is.",
        ],
        source: `${AWS}glue/`,
        ask: "d3-aiml-13",
      },
      {
        title: "Kinesis catches data as it flows.",
        text: [
          "Clicks on a site, readings from sensors, live video: **Amazon Kinesis** takes data in the moment it arrives.",
          "Clue words: **real time** and **streaming**.",
        ],
        source: `${AWS}kinesis/`,
        ask: "d3-aiml-15",
      },
      {
        title: "EMR runs the big open-source tools.",
        text: [
          "Programs such as **Apache Spark** and **Apache Hive** spread one huge job over many machines.",
          "**Amazon EMR** sets up those machines and runs the job.",
        ],
        source: `${AWS}emr/`,
        ask: "d3-aiml-17",
      },
      {
        title: "Search it, or draw it.",
        text: [],
        rows: [
          ["OpenSearch Service", "Searches text and logs"],
          ["Amazon Quick", "Charts and dashboards. Used to be QuickSight."],
        ],
        source: `${DOCS}opensearch-service/latest/developerguide/what-is.html`,
        ask: "d3-oth-14",
      },
      {
        title: "What does the team want to do?",
        text: ["Ask, clean, catch, or show. One verb each."],
        source: `${AWS}big-data/datalakes-and-analytics/`,
        sort: {
          prompt: "Which service?",
          bins: ["Athena", "Glue", "Kinesis", "Quick"],
          items: [
            { text: "One SQL question about last month's log files in S3", bin: 0, why: "No server, no loading." },
            { text: "Clean the files every night and move them", bin: 1, why: "That is ETL." },
            { text: "Read clicks the second they happen", bin: 2, why: "Streaming data." },
            { text: "A sales chart the manager opens every Monday", bin: 3, why: "Dashboards." },
            { text: "A list of every data set and its columns", bin: 1, why: "The Data Catalog." },
            { text: "Ten thousand sensors sending all day", bin: 2, why: "It never stops arriving." },
          ],
        },
      },
    ],
    again: ["d3-aiml-38", "d3-aiml-36", "d3-aiml-16"],
    test: ["d3-aiml-30", "d3-aiml-39", "d4-costtools-20", "d3-aiml-27", "d3-aiml-02"],
  },
  {
    slug: "ways-to-drive-aws",
    day: 5,
    domain: 3,
    title: "Ways to drive AWS",
    promise: "know when to click, when to script, and when to write a template",
    lesson: "ec2-fundamentals",
    cards: [
      {
        title: "Click, type, or program.",
        text: [],
        rows: [
          ["Console", "The website. For looking, and for one-off jobs."],
          ["CLI", "Commands in a terminal. For scripts."],
          ["SDK", "Calls from your own code: Python, Java, and others."],
        ],
        source: `${DOCS}whitepapers/latest/aws-overview/accessing-aws-services.html`,
        ask: "d3-aiml-22",
      },
      {
        title: "Write the setup down once.",
        text: [
          "**Infrastructure as code** means a file says what you want, and AWS builds it.",
          "**AWS CloudFormation** reads a template in JSON or YAML and builds a **stack**: resources that are created, changed, and deleted together.",
        ],
        source: `${DOCS}AWSCloudFormation/latest/UserGuide/Welcome.html`,
        ask: "d3-aiml-18",
      },
      {
        title: "Once by hand, twice by template.",
        text: [
          "Changing one setting today? Use the console. Building the same thing in six Regions? Write a template.",
          "Prefer TypeScript or Python? The **AWS CDK** turns your code into a CloudFormation template.",
        ],
        source: `${DOCS}cdk/v2/guide/home.html`,
        ask: "d3-oth-22",
      },
      {
        title: "How would you do it?",
        text: ["Once or many times? By a person or by a program?"],
        source: `${DOCS}whitepapers/latest/aws-overview/accessing-aws-services.html`,
        sort: {
          prompt: "Which way fits?",
          bins: ["Console", "CLI", "SDK", "CloudFormation"],
          items: [
            { text: "Look at one bucket's settings", bin: 0, why: "One look, one click." },
            { text: "A nightly shell script that copies files", bin: 1, why: "Commands fit in scripts." },
            { text: "A Python app that saves photos to S3", bin: 2, why: "Your code calls AWS itself." },
            { text: "The same network in five accounts", bin: 3, why: "One template, five stacks." },
            { text: "Your first try at a service you don't know", bin: 0, why: "Clicking around is how you learn." },
            { text: "Delete a whole test environment in one go", bin: 3, why: "Delete the stack." },
          ],
        },
      },
      {
        title: "Systems Manager looks after the whole fleet.",
        text: [
          "Four hundred servers, some of them in your own building.",
          "**AWS Systems Manager** patches them, runs commands on them, and lists what is installed, all from one place.",
        ],
        source: `${DOCS}systems-manager/latest/userguide/what-is-systems-manager.html`,
        ask: "d3-oth-24",
      },
      {
        title: "Outposts brings AWS to your building.",
        text: [
          "Sometimes data has to stay on site. **AWS Outposts** puts AWS's own servers in your building, and AWS looks after them.",
          "You use the same tools as in any Region.",
        ],
        source: `${AWS}outposts/`,
        ask: "d3-compute-33",
      },
    ],
    again: ["d3-oth-23", "d3-aiml-20", "d3-aiml-35"],
    test: ["d3-aiml-32", "d3-aiml-23", "d3-compute-34", "d3-aiml-19", "d3-aiml-31"],
  },
  {
    slug: "builders-desktops-and-gadgets",
    day: 5,
    domain: 3,
    title: "Builders, desktops, and gadgets",
    promise: "recognize the small services that turn up in one question each",
    lesson: "developer-business-and-iot-services",
    cards: [
      {
        title: "From code to live.",
        text: [],
        rows: [
          ["CodeBuild", "Compiles the code and runs the tests"],
          ["CodePipeline", "Runs every step of a release, in order"],
          ["X-Ray", "Finds the slow part once it is running"],
        ],
        source: `${DOCS}codepipeline/latest/userguide/welcome.html`,
        ask: "d3-oth-02",
      },
      {
        title: "Amplify puts a web app online.",
        text: [
          "**AWS Amplify** is for people who build the part you see. They push their code, and it goes online.",
          "It can add sign-in and a database, with no servers to set up.",
        ],
        source: `${DOCS}amplify/latest/userguide/welcome.html`,
        ask: "d3-oth-10",
      },
      {
        title: "How much of a computer do they need?",
        text: [],
        rows: [
          ["WorkSpaces", "A whole desktop"],
          ["AppStream 2.0", "One program, in a browser"],
          ["WorkSpaces Secure Browser", "Only a browser, for internal sites"],
        ],
        source: `${DOCS}workspaces/latest/adminguide/amazon-workspaces.html`,
        ask: "d3-oth-07",
      },
      {
        title: "IoT Core connects the gadgets.",
        text: [
          "Trucks, thermostats, factory machines. **AWS IoT Core** lets devices connect safely and send in their readings.",
          "It passes the messages on to other services, such as Lambda or S3.",
        ],
        source: `${DOCS}iot/latest/developerguide/aws-iot-how-it-works.html`,
        ask: "d3-oth-11",
      },
      {
        title: "One question each.",
        text: ["The exam rarely goes deep on these. Match the job to the name and move on."],
        source: `${DOCS}appstream2/latest/developerguide/what-is-appstream.html`,
        sort: {
          prompt: "Which service?",
          bins: ["WorkSpaces", "AppStream 2.0", "Amplify", "IoT Core"],
          items: [
            { text: "A full Windows desktop for a new employee", bin: 0, why: "The whole computer." },
            { text: "One heavy design program for students", bin: 1, why: "Just the program." },
            { text: "A new web app, online by tonight", bin: 2, why: "Push the code and it is hosted." },
            { text: "Thousands of meters reporting electricity use", bin: 3, why: "Devices sending messages." },
            { text: "A front-end developer who needs user sign-in", bin: 2, why: "Amplify can add it." },
            { text: "Contractors who need their own computer for six weeks", bin: 0, why: "A desktop you can take back." },
          ],
        },
      },
    ],
    again: ["d3-oth-01", "d3-oth-09", "d3-oth-12"],
    test: ["d3-oth-03", "d3-oth-08", "d3-oth-13", "d3-integ-29", "d3-compute-36"],
  },
];
