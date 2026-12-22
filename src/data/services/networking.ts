import type { ServiceEntry } from "../../lib/types";

export const networking: ServiceEntry[] = [
  {
    id: "amazon-api-gateway",
    name: "Amazon API Gateway",
    shortName: "API Gateway",
    domain: 3,
    category: "Networking and Content Delivery",
    purpose: "Creates, publishes, secures, and monitors APIs.",
    whenToUse:
      "Use it to give an application a REST, HTTP, or WebSocket API without running API servers yourself.",
    reference: {
      label: "What is Amazon API Gateway?",
      url: "https://docs.aws.amazon.com/apigateway/latest/developerguide/welcome.html",
    },
    lastVerified: "2026-07-29",
    aliases: [
      "API Gateway",
      "API management",
      "REST API",
      "API front door",
    ],
    relatedTerms: ["API", "REST", "WebSocket", "managed API"],
  },
  {
    id: "amazon-cloudfront",
    name: "Amazon CloudFront",
    shortName: "CloudFront",
    domain: 3,
    category: "Networking and Content Delivery",
    purpose:
      "A content delivery network. It keeps copies of your content at edge locations close to your users.",
    whenToUse:
      "Use it to make websites, files, and media load faster around the world.",
    reference: {
      label: "What is Amazon CloudFront?",
      url: "https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/Introduction.html",
    },
    lastVerified: "2026-07-29",
    aliases: [
      "CloudFront",
      "CDN",
      "content delivery network",
      "edge cache",
    ],
    relatedTerms: ["CDN", "edge location", "caching", "low latency"],
  },
  {
    id: "aws-direct-connect",
    name: "AWS Direct Connect",
    shortName: "Direct Connect",
    domain: 3,
    category: "Networking and Content Delivery",
    purpose:
      "A dedicated private network connection between your premises and AWS.",
    whenToUse:
      "Use it when you need consistent performance and do not want the traffic on the public internet.",
    reference: {
      label: "What is AWS Direct Connect?",
      url: "https://docs.aws.amazon.com/directconnect/latest/UserGuide/Welcome.html",
    },
    lastVerified: "2026-07-29",
    aliases: [
      "Direct Connect",
      "dedicated connection",
      "private connection",
      "DX",
    ],
    relatedTerms: ["dedicated network", "private link to AWS", "hybrid"],
  },
  {
    id: "aws-global-accelerator",
    name: "AWS Global Accelerator",
    shortName: "Global Accelerator",
    domain: 3,
    category: "Networking and Content Delivery",
    purpose:
      "Sends user traffic over the AWS global network to the nearest healthy endpoint, through static IP addresses.",
    whenToUse:
      "Use it when an application needs a fixed address or fast failover between Regions.",
    reference: {
      label: "What is AWS Global Accelerator?",
      url: "https://docs.aws.amazon.com/global-accelerator/latest/dg/what-is-global-accelerator.html",
    },
    lastVerified: "2026-07-29",
    aliases: [
      "Global Accelerator",
      "traffic acceleration",
      "anycast IP",
      "global routing",
    ],
    relatedTerms: ["global network", "performance routing", "static IP"],
  },
  {
    id: "aws-privatelink",
    name: "AWS PrivateLink",
    shortName: "PrivateLink",
    domain: 3,
    category: "Networking and Content Delivery",
    purpose:
      "Connects your VPC privately to AWS services, other VPCs, and your own network.",
    whenToUse:
      "Use it to reach an AWS or partner service without sending the traffic over the public internet.",
    reference: {
      label: "What is AWS PrivateLink?",
      url: "https://docs.aws.amazon.com/vpc/latest/privatelink/what-is-privatelink.html",
    },
    lastVerified: "2026-07-29",
    aliases: [
      "PrivateLink",
      "private connectivity",
      "VPC endpoint",
      "private endpoint",
    ],
    relatedTerms: ["private connectivity", "VPC endpoint", "no internet exposure"],
    relatedServices: ["amazon-vpc"],
  },
  {
    id: "amazon-route-53",
    name: "Amazon Route 53",
    shortName: "Route 53",
    domain: 3,
    category: "Networking and Content Delivery",
    purpose:
      "The AWS service for DNS. It also registers domain names and checks the health of your resources.",
    whenToUse:
      "Use it to turn a name into an address, and to route users by things like latency or failover.",
    reference: {
      label: "What is Amazon Route 53?",
      url: "https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/Welcome.html",
    },
    lastVerified: "2026-07-29",
    aliases: [
      "Route 53",
      "DNS",
      "domain name system",
      "domain registration",
    ],
    relatedTerms: ["DNS", "domain", "routing", "health check"],
  },
  {
    id: "aws-transit-gateway",
    name: "AWS Transit Gateway",
    shortName: "Transit Gateway",
    domain: 3,
    category: "Networking and Content Delivery",
    purpose: "A hub that connects many VPCs and on-premises networks.",
    whenToUse:
      "Use it when many networks have to reach each other and a separate link for every pair would be too many.",
    reference: {
      label: "What is AWS Transit Gateway?",
      url: "https://docs.aws.amazon.com/vpc/latest/tgw/what-is-transit-gateway.html",
    },
    lastVerified: "2026-07-29",
    aliases: [
      "Transit Gateway",
      "network hub",
      "VPC interconnect",
      "transit hub",
    ],
    relatedTerms: ["network hub", "VPC peering at scale", "central gateway"],
    relatedServices: ["amazon-vpc"],
  },
  {
    id: "amazon-vpc",
    name: "Amazon VPC",
    shortName: "VPC",
    domain: 3,
    category: "Networking and Content Delivery",
    purpose: "Your own isolated virtual network on AWS.",
    whenToUse:
      "Use it to control the IP ranges, subnets, route tables, and gateways around your resources.",
    reference: {
      label: "What is Amazon VPC?",
      url: "https://docs.aws.amazon.com/vpc/latest/userguide/what-is-amazon-vpc.html",
    },
    lastVerified: "2026-07-29",
    aliases: [
      "VPC",
      "Virtual Private Cloud",
      "private network",
      "virtual network",
    ],
    relatedTerms: ["private network", "subnet", "isolation", "virtual network"],
  },
  {
    id: "aws-vpn",
    name: "AWS VPN",
    shortName: "VPN",
    domain: 3,
    category: "Networking and Content Delivery",
    purpose:
      "Encrypted connections to AWS, in two kinds: Site-to-Site VPN for whole networks and Client VPN for single users.",
    whenToUse:
      "Use Site-to-Site VPN to connect an office or a data center, and Client VPN for people who work remotely.",
    reference: {
      label: "AWS VPN overview",
      url: "https://docs.aws.amazon.com/vpn/",
    },
    lastVerified: "2026-07-29",
    aliases: [
      "VPN",
      "Site-to-Site VPN",
      "Client VPN",
      "virtual private network",
      "encrypted tunnel",
    ],
    relatedTerms: ["VPN", "encrypted tunnel", "remote access", "hybrid network"],
    relatedServices: ["amazon-vpc"],
  },
];
