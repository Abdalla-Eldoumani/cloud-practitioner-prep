import type { KnowledgeCheckDatum } from "@/components/diagrams/KnowledgeCheck";

// Which services the drawing shows. Nothing here may import the catalog: this runs in the
// browser and would bring the whole catalog along. core-services-map.ts looks the names up
// while the site is built.

// Services from one category of the catalog.
export type CategoryColumn = string[];

export const CATEGORY_COLUMNS: CategoryColumn[] = [
  ["amazon-ec2"], // Compute
  ["aws-lambda", "aws-fargate"], // Serverless
  ["amazon-s3", "amazon-ebs"], // Storage
  ["amazon-rds", "amazon-dynamodb"], // Database
  ["amazon-vpc", "amazon-route-53"], // Networking and Content Delivery
];

// Read by the diagram check.
export const CORE_SERVICE_IDS = CATEGORY_COLUMNS.flat();

export interface ResolvedService {
  id: string;
  name: string;
  note: string;
}

export interface ResolvedCategory {
  category: string;
  services: ResolvedService[];
}

export const coreServicesCheck: KnowledgeCheckDatum = {
  prompt: "Which of these AWS services is in the Compute category?",
  options: [
    { id: "ec2-compute", text: "Amazon EC2" },
    { id: "s3-storage", text: "Amazon S3" },
    { id: "rds-database", text: "Amazon RDS" },
    { id: "route53-networking", text: "Amazon Route 53" },
  ],
  correct: ["ec2-compute"],
  explanation:
    "Amazon EC2 gives you virtual servers, which is compute. Amazon S3 is storage, Amazon RDS is a database, and Amazon Route 53 is DNS, which belongs to networking.",
  reference: {
    label: "AWS: What is Amazon EC2?",
    url: "https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/concepts.html",
  },
};
