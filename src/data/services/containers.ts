import type { ServiceEntry } from "../../lib/types";

export const containers: ServiceEntry[] = [
  {
    id: "amazon-ecr",
    name: "Amazon ECR",
    shortName: "ECR",
    domain: 3,
    category: "Containers",
    purpose: "A managed registry that stores and shares container images.",
    whenToUse: "Use it to keep the images that your containers start from.",
    reference: {
      label: "What is Amazon Elastic Container Registry?",
      url: "https://docs.aws.amazon.com/AmazonECR/latest/userguide/what-is-ecr.html",
    },
    lastVerified: "2026-07-29",
    aliases: [
      "ECR",
      "Elastic Container Registry",
      "container registry",
      "image registry",
    ],
    relatedTerms: ["container image", "Docker image", "registry"],
  },
  {
    id: "amazon-ecs",
    name: "Amazon ECS",
    shortName: "ECS",
    domain: 3,
    category: "Containers",
    purpose: "AWS's own service for running, scaling, and managing containers.",
    whenToUse: "Use it to run containers when you do not need Kubernetes.",
    reference: {
      label: "What is Amazon Elastic Container Service?",
      url: "https://docs.aws.amazon.com/AmazonECS/latest/developerguide/Welcome.html",
    },
    lastVerified: "2026-07-29",
    aliases: [
      "ECS",
      "Elastic Container Service",
      "container orchestration",
      "containers",
    ],
    relatedTerms: ["container", "task", "cluster", "orchestration"],
  },
  {
    id: "amazon-eks",
    name: "Amazon EKS",
    shortName: "EKS",
    domain: 3,
    category: "Containers",
    purpose: "Managed Kubernetes. AWS runs the control plane for you.",
    whenToUse: "Use it when your team already works with Kubernetes.",
    reference: {
      label: "What is Amazon EKS?",
      url: "https://docs.aws.amazon.com/eks/latest/userguide/what-is-eks.html",
    },
    lastVerified: "2026-07-29",
    aliases: [
      "EKS",
      "Elastic Kubernetes Service",
      "Kubernetes",
      "managed Kubernetes",
    ],
    relatedTerms: ["Kubernetes", "container", "cluster", "control plane"],
  },
];
