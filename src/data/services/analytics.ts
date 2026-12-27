import type { ServiceEntry } from "../../lib/types";

export const analytics: ServiceEntry[] = [
  {
    id: "amazon-athena",
    name: "Amazon Athena",
    shortName: "Athena",
    domain: 3,
    category: "Analytics",
    purpose:
      "Runs standard SQL queries directly on data in Amazon S3. It is serverless.",
    whenToUse:
      "Use it to ask questions of files that are already in S3, with no database to set up.",
    reference: {
      label: "What is Amazon Athena?",
      url: "https://docs.aws.amazon.com/athena/latest/ug/what-is.html",
    },
    lastVerified: "2026-12-27",
    aliases: [
      "Athena",
      "query S3 with SQL",
      "serverless query",
      "SQL on S3",
    ],
    relatedTerms: ["SQL", "query", "serverless", "Amazon S3"],
  },
  {
    id: "amazon-emr",
    name: "Amazon EMR",
    shortName: "EMR",
    domain: 3,
    category: "Analytics",
    purpose:
      "Runs open-source big data frameworks, such as Apache Spark and Apache Hadoop, on managed clusters.",
    whenToUse:
      "Use it to process very large datasets with Spark or Hadoop without looking after the clusters yourself.",
    reference: {
      label: "What is Amazon EMR?",
      url: "https://docs.aws.amazon.com/emr/latest/ManagementGuide/emr-what-is-emr.html",
    },
    lastVerified: "2026-12-27",
    aliases: [
      "EMR",
      "big data",
      "Hadoop",
      "Spark",
      "big data Hadoop Spark",
    ],
    relatedTerms: ["big data", "Hadoop", "Spark", "cluster"],
  },
  {
    id: "aws-glue",
    name: "AWS Glue",
    shortName: "Glue",
    domain: 3,
    category: "Analytics",
    purpose:
      "Finds, prepares, and moves data for analysis. This is called ETL: extract, transform, and load. It is serverless.",
    whenToUse:
      "Use it to catalog your data, clean it, and move it from one store to another.",
    reference: {
      label: "What is AWS Glue?",
      url: "https://docs.aws.amazon.com/glue/latest/dg/what-is-glue.html",
    },
    lastVerified: "2026-12-27",
    aliases: [
      "Glue",
      "ETL",
      "data catalog",
      "data integration",
      "extract transform load",
    ],
    relatedTerms: ["ETL", "data catalog", "data integration", "data pipeline"],
  },
  {
    id: "amazon-kinesis",
    name: "Amazon Kinesis",
    shortName: "Kinesis",
    domain: 3,
    category: "Analytics",
    purpose: "Collects, processes, and analyzes streaming data in real time.",
    whenToUse:
      "Use it for data that never stops arriving, such as logs, clicks, or sensor readings.",
    reference: {
      label: "What is Amazon Kinesis Data Streams?",
      url: "https://docs.aws.amazon.com/streams/latest/dev/introduction.html",
    },
    lastVerified: "2026-12-27",
    aliases: [
      "Kinesis",
      "streaming data",
      "real-time streaming",
      "data streams",
    ],
    relatedTerms: ["streaming", "real time", "ingestion", "data streams"],
  },
  {
    id: "amazon-opensearch-service",
    name: "Amazon OpenSearch Service",
    shortName: "OpenSearch",
    domain: 3,
    category: "Analytics",
    purpose: "Runs OpenSearch for you, for searching text and analyzing logs.",
    whenToUse:
      "Use it to search through documents, or through logs when you monitor and troubleshoot an application.",
    reference: {
      label: "What is Amazon OpenSearch Service?",
      url: "https://docs.aws.amazon.com/opensearch-service/latest/developerguide/what-is.html",
    },
    lastVerified: "2026-12-27",
    aliases: [
      "OpenSearch",
      "search and log analytics",
      "log analytics",
      "search",
    ],
    relatedTerms: ["search", "log analytics", "observability", "logs"],
  },
  {
    id: "amazon-quicksight",
    name: "Amazon Quick",
    shortName: "Quick",
    domain: 3,
    category: "Analytics",
    purpose:
      "Explores business data and builds interactive dashboards. The exam guide called it Amazon QuickSight until October 2026, and the dashboard part is now named Quick Sight.",
    whenToUse:
      "Use it when people across a company want to see their data in charts and reports. AWS renamed it AWS Quick in November 2026, but the exam guide still says Amazon Quick.",
    reference: {
      label: "Quick Sight, the dashboard part of AWS Quick",
      url: "https://docs.aws.amazon.com/quick/latest/userguide/quick-bi.html",
    },
    lastVerified: "2026-12-27",
    aliases: [
      "Amazon QuickSight",
      "QuickSight",
      "Quick Sight",
      "AWS Quick",
      "BI dashboards",
      "business intelligence",
      "dashboards",
      "data visualization",
    ],
    relatedTerms: [
      "business intelligence",
      "dashboards",
      "visualization",
      "reports",
    ],
  },
  {
    id: "amazon-redshift",
    name: "Amazon Redshift",
    shortName: "Redshift",
    domain: 3,
    category: "Analytics",
    purpose:
      "A managed data warehouse. It runs analytics over very large amounts of structured data.",
    whenToUse:
      "Use it for reports and complex SQL queries over years of business data.",
    reference: {
      label: "What is Amazon Redshift?",
      url: "https://docs.aws.amazon.com/redshift/latest/mgmt/welcome.html",
    },
    lastVerified: "2026-12-27",
    aliases: [
      "Redshift",
      "data warehouse",
      "warehouse",
      "analytics database",
      "OLAP",
    ],
    relatedTerms: ["data warehouse", "analytics", "OLAP", "structured data"],
  },
];
