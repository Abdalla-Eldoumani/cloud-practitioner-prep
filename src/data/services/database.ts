import type { ServiceEntry } from "../../lib/types";

export const database: ServiceEntry[] = [
  {
    id: "amazon-aurora",
    name: "Amazon Aurora",
    shortName: "Aurora",
    domain: 3,
    category: "Database",
    purpose:
      "A managed relational database that AWS built, compatible with MySQL and PostgreSQL.",
    whenToUse:
      "Use it when you want MySQL or PostgreSQL with more performance and availability than the standard engines.",
    reference: {
      label: "What is Amazon Aurora?",
      url: "https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/CHAP_AuroraOverview.html",
    },
    lastVerified: "2026-07-29",
    aliases: [
      "Aurora",
      "relational database",
      "MySQL compatible",
      "PostgreSQL compatible",
    ],
    relatedTerms: ["relational", "MySQL", "PostgreSQL", "managed database"],
  },
  {
    id: "amazon-documentdb",
    name: "Amazon DocumentDB",
    shortName: "DocumentDB",
    domain: 3,
    category: "Database",
    purpose: "A managed document database that is compatible with MongoDB.",
    whenToUse:
      "Use it for an application that stores JSON-like documents or already runs on MongoDB.",
    reference: {
      label: "What is Amazon DocumentDB?",
      url: "https://docs.aws.amazon.com/documentdb/latest/devguide/what-is.html",
    },
    lastVerified: "2026-07-29",
    aliases: [
      "DocumentDB",
      "document database",
      "MongoDB compatible",
      "JSON database",
    ],
    relatedTerms: ["document database", "MongoDB", "documents", "NoSQL"],
  },
  {
    id: "amazon-dynamodb",
    name: "Amazon DynamoDB",
    shortName: "DynamoDB",
    domain: 3,
    category: "Database",
    purpose:
      "A serverless NoSQL database for key-value data and documents, fast at any scale.",
    whenToUse:
      "Use it for simple lookups that have to stay fast no matter how much traffic there is.",
    reference: {
      label: "What is Amazon DynamoDB?",
      url: "https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Introduction.html",
    },
    lastVerified: "2026-07-29",
    aliases: [
      "DynamoDB",
      "NoSQL",
      "key-value",
      "key-value database",
      "NoSQL key-value",
    ],
    relatedTerms: ["NoSQL", "key-value", "document", "serverless database"],
    relatedServices: ["amazon-rds"],
  },
  {
    id: "amazon-elasticache",
    name: "Amazon ElastiCache",
    shortName: "ElastiCache",
    domain: 3,
    category: "Database",
    purpose: "An in-memory cache that runs Valkey, Memcached, or Redis OSS.",
    whenToUse:
      "Use it to keep data you read often in memory, so that the application is faster and the database has less to do.",
    reference: {
      label: "What is Amazon ElastiCache?",
      url: "https://docs.aws.amazon.com/AmazonElastiCache/latest/dg/WhatIs.html",
    },
    lastVerified: "2026-07-29",
    aliases: [
      "ElastiCache",
      "in-memory cache",
      "caching",
      "Valkey",
      "Memcached",
      "Redis OSS",
      "Redis",
    ],
    relatedTerms: [
      "cache",
      "in-memory",
      "Valkey",
      "Redis OSS",
      "Memcached",
      "low latency",
    ],
  },
  {
    id: "amazon-neptune",
    name: "Amazon Neptune",
    shortName: "Neptune",
    domain: 3,
    category: "Database",
    purpose: "A managed graph database, for data where the connections matter.",
    whenToUse:
      "Use it for social networks, recommendations, and fraud detection.",
    reference: {
      label: "What is Amazon Neptune?",
      url: "https://docs.aws.amazon.com/neptune/latest/userguide/intro.html",
    },
    lastVerified: "2026-07-29",
    aliases: ["Neptune", "graph database", "connected data"],
    relatedTerms: ["graph database", "relationships", "graph", "connected data"],
  },
  {
    id: "amazon-rds",
    name: "Amazon RDS",
    shortName: "RDS",
    domain: 3,
    category: "Database",
    purpose:
      "A managed relational database. It runs engines such as MySQL, PostgreSQL, MariaDB, Oracle, and SQL Server.",
    whenToUse:
      "Use it for a standard SQL database when you want AWS to set it up, patch it, and back it up.",
    reference: {
      label: "What is Amazon RDS?",
      url: "https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/Welcome.html",
    },
    lastVerified: "2026-07-29",
    aliases: [
      "RDS",
      "Relational Database Service",
      "relational database",
      "SQL database",
      "managed database",
    ],
    relatedTerms: ["relational", "SQL", "managed database", "database engine"],
    relatedServices: ["amazon-dynamodb"],
  },
];
