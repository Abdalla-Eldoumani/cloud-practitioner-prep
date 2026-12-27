import type { ServiceEntry } from "../../lib/types";

export const storage: ServiceEntry[] = [
  {
    id: "aws-backup",
    name: "AWS Backup",
    shortName: "Backup",
    domain: 3,
    category: "Storage",
    purpose: "Backs up many AWS services from one place.",
    whenToUse:
      "Use it when one backup plan should cover all of them, instead of one per service.",
    reference: {
      label: "What is AWS Backup?",
      url: "https://docs.aws.amazon.com/aws-backup/latest/devguide/whatisbackup.html",
    },
    lastVerified: "2026-12-27",
    aliases: ["Backup", "centralized backup", "backup policy"],
    relatedTerms: ["backup", "restore", "data protection", "retention"],
  },
  {
    id: "amazon-ebs",
    name: "Amazon EBS",
    shortName: "EBS",
    domain: 3,
    category: "Storage",
    purpose:
      "Block storage: disks for EC2 instances. A volume attaches to one instance at a time, except a Provisioned IOPS volume with Multi-Attach.",
    whenToUse:
      "Use it for a boot disk, a database, or anything else on an instance that needs a disk of its own.",
    reference: {
      label: "What is Amazon EBS?",
      url: "https://docs.aws.amazon.com/ebs/latest/userguide/what-is-ebs.html",
    },
    lastVerified: "2026-12-27",
    aliases: [
      "EBS",
      "Elastic Block Store",
      "block storage",
      "volumes",
      "disk storage",
    ],
    relatedTerms: ["block storage", "volume", "snapshot", "persistent disk"],
    relatedServices: ["amazon-efs", "amazon-s3"],
  },
  {
    id: "amazon-efs",
    name: "Amazon EFS",
    shortName: "EFS",
    domain: 3,
    category: "Storage",
    purpose:
      "A shared file system that many instances can use at the same time.",
    whenToUse:
      "Use it when several Linux instances need the same files. It grows and shrinks by itself.",
    reference: {
      label: "What is Amazon Elastic File System?",
      url: "https://docs.aws.amazon.com/efs/latest/ug/whatisefs.html",
    },
    lastVerified: "2026-12-27",
    aliases: [
      "EFS",
      "Elastic File System",
      "file storage",
      "shared file system",
      "NFS",
    ],
    relatedTerms: ["file storage", "shared storage", "mount", "elastic"],
    relatedServices: ["amazon-ebs", "amazon-s3"],
  },
  {
    id: "aws-elastic-disaster-recovery",
    name: "AWS Elastic Disaster Recovery",
    shortName: "AWS DRS",
    domain: 3,
    category: "Storage",
    purpose:
      "Keeps copies of your servers in AWS, so that you can start them there after an outage.",
    whenToUse:
      "Use it when servers have to be running again within minutes of a disaster.",
    reference: {
      label: "What is AWS Elastic Disaster Recovery?",
      url: "https://docs.aws.amazon.com/drs/latest/userguide/what-is-drs.html",
    },
    lastVerified: "2026-12-27",
    aliases: [
      "Elastic Disaster Recovery",
      "AWS DRS",
      "DRS",
      "disaster recovery",
      "failover",
    ],
    relatedTerms: ["disaster recovery", "replication", "failover", "recovery"],
  },
  {
    id: "amazon-fsx",
    name: "Amazon FSx",
    shortName: "FSx",
    domain: 3,
    category: "Storage",
    purpose:
      "Managed file systems that others built, such as Windows File Server, Lustre, NetApp ONTAP, and OpenZFS.",
    whenToUse:
      "Use it when an application needs one of those, such as a Windows file share.",
    reference: {
      label: "Amazon FSx",
      url: "https://aws.amazon.com/fsx/",
    },
    lastVerified: "2026-12-27",
    aliases: [
      "FSx",
      "managed file system",
      "Windows File Server",
      "Lustre",
      "file storage",
    ],
    relatedTerms: ["file storage", "Windows", "Lustre", "ONTAP", "OpenZFS"],
  },
  {
    id: "amazon-s3",
    name: "Amazon S3",
    shortName: "S3",
    domain: 3,
    category: "Storage",
    purpose:
      "Object storage. It keeps any amount of data as objects in buckets.",
    whenToUse:
      "Use it for files, backups, data lakes, and the images and pages of a website.",
    reference: {
      label: "What is Amazon S3?",
      url: "https://docs.aws.amazon.com/AmazonS3/latest/userguide/Welcome.html",
    },
    lastVerified: "2026-12-27",
    aliases: [
      "S3",
      "Simple Storage Service",
      "object storage",
      "buckets",
      "blob storage",
    ],
    relatedTerms: ["object storage", "bucket", "object", "durability"],
    relatedServices: ["amazon-ebs", "amazon-efs"],
  },
  {
    id: "amazon-s3-glacier",
    name: "Amazon S3 Glacier",
    shortName: "S3 Glacier",
    domain: 3,
    category: "Storage",
    purpose: "Low-cost storage classes of Amazon S3 for archives.",
    whenToUse:
      "Use it for data you have to keep for years and rarely open, when it may take a while to come back.",
    reference: {
      label: "Understanding S3 Glacier storage classes for long-term data storage",
      url: "https://docs.aws.amazon.com/AmazonS3/latest/userguide/glacier-storage-classes.html",
    },
    lastVerified: "2026-12-27",
    aliases: [
      "S3 Glacier",
      "Glacier",
      "archive storage",
      "cold storage",
      "long-term archive",
    ],
    relatedTerms: ["archive", "cold storage", "retrieval", "storage class"],
  },
  {
    id: "aws-storage-gateway",
    name: "AWS Storage Gateway",
    shortName: "Storage Gateway",
    domain: 3,
    category: "Storage",
    purpose:
      "Lets applications in your own data center use storage on AWS, with a local cache.",
    whenToUse:
      "Use it when the data center stays and the data should live in the cloud.",
    reference: {
      label: "What is AWS Storage Gateway?",
      url: "https://aws.amazon.com/storagegateway/",
    },
    lastVerified: "2026-12-27",
    aliases: [
      "Storage Gateway",
      "hybrid storage",
      "on-premises storage gateway",
    ],
    relatedTerms: ["hybrid", "on-premises", "cache", "cloud storage"],
  },
];
