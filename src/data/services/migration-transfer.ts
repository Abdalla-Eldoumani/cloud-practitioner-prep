import type { ServiceEntry } from "../../lib/types";

// The Snow Family left the exam with version 1.3 of the guide, so it has no entry.
export const migrationTransfer: ServiceEntry[] = [
  {
    id: "aws-application-discovery-service",
    name: "AWS Application Discovery Service",
    shortName: "Application Discovery Service",
    domain: 3,
    category: "Migration and Transfer",
    purpose:
      "Collects information about your on-premises servers and applications before a migration.",
    whenToUse:
      "Use it at the start of a move, to find out what you have and what depends on what. AWS retires it on March 31, 2027 and points customers to AWS Transform, but it is still on the exam's in-scope list.",
    reference: {
      label: "What is AWS Application Discovery Service?",
      url: "https://docs.aws.amazon.com/application-discovery/latest/userguide/what-is-appdiscovery.html",
    },
    lastVerified: "2026-12-22",
    aliases: [
      "Application Discovery Service",
      "discovery",
      "migration discovery",
      "server inventory",
    ],
    relatedTerms: ["discovery", "inventory", "migration planning", "dependencies"],
  },
  {
    id: "aws-application-migration-service",
    name: "AWS Application Migration Service",
    shortName: "MGN",
    domain: 3,
    category: "Migration and Transfer",
    purpose:
      "Moves whole servers to AWS as they are, which is called rehosting, or lift and shift. AWS now calls it AWS Transform MGN; the exam guide uses the earlier name.",
    whenToUse:
      "Use it to move existing applications with as few changes as possible.",
    reference: {
      label: "AWS Transform MGN (formerly AWS Application Migration Service)",
      url: "https://aws.amazon.com/application-migration-service/",
    },
    lastVerified: "2026-10-03",
    aliases: [
      "Application Migration Service",
      "MGN",
      "AWS Transform MGN",
      "lift and shift",
      "rehost",
      "server migration",
    ],
    relatedTerms: ["lift and shift", "rehost", "replication", "migration"],
  },
  {
    id: "aws-dms",
    name: "AWS Database Migration Service",
    shortName: "DMS",
    domain: 3,
    category: "Migration and Transfer",
    purpose:
      "Moves databases to AWS, either once or by copying ongoing changes until you switch over.",
    whenToUse:
      "Use it to move a database while the application keeps running, to the same engine or a different one.",
    reference: {
      label: "What is AWS Database Migration Service?",
      url: "https://docs.aws.amazon.com/dms/latest/userguide/Welcome.html",
    },
    lastVerified: "2026-07-29",
    aliases: [
      "DMS",
      "Database Migration Service",
      "database migration",
      "migrate database",
    ],
    relatedTerms: ["database migration", "replication", "downtime", "migration"],
  },
  {
    id: "migration-evaluator",
    name: "Migration Evaluator",
    shortName: "Migration Evaluator",
    domain: 3,
    category: "Migration and Transfer",
    purpose:
      "Compares what you spend on premises today with what AWS would cost.",
    whenToUse: "Use it to make the business case for a move.",
    reference: {
      label: "Migration Evaluator",
      url: "https://aws.amazon.com/migration-evaluator/",
    },
    lastVerified: "2026-07-29",
    aliases: [
      "Migration Evaluator",
      "business case",
      "cost projection",
      "migration assessment",
    ],
    relatedTerms: ["business case", "cost projection", "assessment", "planning"],
  },
  {
    id: "aws-migration-hub",
    name: "AWS Migration Hub",
    shortName: "Migration Hub",
    domain: 3,
    category: "Migration and Transfer",
    purpose:
      "One place to plan a migration and track each application as it moves.",
    whenToUse:
      "Use it when a move involves several tools. AWS retires it on March 31, 2027 and points customers to AWS Transform, but it is still on the exam's in-scope list.",
    reference: {
      label: "What is AWS Migration Hub?",
      url: "https://docs.aws.amazon.com/migrationhub/latest/ug/whatishub.html",
    },
    lastVerified: "2026-12-22",
    aliases: [
      "Migration Hub",
      "migration tracking",
      "migration dashboard",
      "track migrations",
    ],
    relatedTerms: ["migration tracking", "dashboard", "progress", "planning"],
  },
  {
    id: "aws-schema-conversion-tool",
    name: "AWS Schema Conversion Tool",
    shortName: "SCT",
    domain: 3,
    category: "Migration and Transfer",
    purpose: "Converts a database schema from one engine to another.",
    whenToUse:
      "Use it together with AWS DMS when the old and the new database run different engines.",
    reference: {
      label: "What is the AWS Schema Conversion Tool?",
      url: "https://docs.aws.amazon.com/SchemaConversionTool/latest/userguide/CHAP_Welcome.html",
    },
    lastVerified: "2026-07-29",
    aliases: [
      "SCT",
      "Schema Conversion Tool",
      "schema conversion",
      "convert database schema",
    ],
    relatedTerms: ["schema conversion", "database engine", "migration", "conversion"],
  },
];
