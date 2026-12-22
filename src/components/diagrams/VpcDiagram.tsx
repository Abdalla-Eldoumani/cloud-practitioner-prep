import type { ReactNode } from "react";
import DiagramFigure, { type DiagramNode } from "@/components/diagrams/DiagramFigure";
import type { KnowledgeCheckDatum } from "@/components/diagrams/KnowledgeCheck";

// One VPC with a public and a private subnet. The NAT gateway is drawn inside the
// public subnet because that is where a public one has to be created.

const nodes: DiagramNode[] = [
  {
    id: "vpc",
    label: "VPC",
    note: "A logically isolated virtual network you have defined, where you launch your AWS resources. It resembles a traditional network in your own data center but runs on the scalable infrastructure of AWS, and you control its address range and routing.",
  },
  {
    id: "public-subnet",
    label: "Public subnet",
    note: "A range of IP addresses in the VPC that must reside in a single Availability Zone. It is public because its route table sends internet-bound traffic to an internet gateway, so it can hold resources that need to be reached directly, such as a public-facing web server.",
  },
  {
    id: "private-subnet",
    label: "Private subnet",
    note: "A range of IP addresses in the VPC that must reside in a single Availability Zone. It has no route to an internet gateway, so the outside cannot reach it directly; it holds resources you want shielded, such as a database.",
  },
  {
    id: "route-table",
    label: "Route table",
    note: "A set of rules that determines where network traffic from your subnet or gateway is directed. A subnet is public only because its route table routes internet-bound traffic to an internet gateway; without that route the same subnet is private.",
  },
  {
    id: "internet-gateway",
    label: "Internet gateway",
    note: "A horizontally scaled, redundant, highly available VPC component that connects your VPC to the internet. Attached to the VPC, it gives a subnet its public internet route and allows two-way communication for resources with public addresses.",
  },
  {
    id: "nat-gateway",
    label: "NAT gateway",
    note: "Lets instances in a private subnet reach the internet for outbound traffic, such as downloading updates, while preventing the internet from starting a connection back to them. It sits in the public subnet and sends that traffic on through the internet gateway.",
  },
  {
    id: "security-group",
    label: "Security group",
    note: "Controls the traffic that is allowed to reach and leave the resources it is associated with. It operates at the instance level and is stateful, so a reply to an allowed request is permitted automatically regardless of its own rules.",
  },
  {
    id: "network-acl",
    label: "Network ACL",
    note: "Allows or denies specific inbound or outbound traffic at the subnet level. Unlike a security group it is stateless, so return traffic must be allowed explicitly by its own rules.",
  },
];

interface SubnetProps {
  name: ReactNode;
  server: string;
  guard: ReactNode;
  route: ReactNode;
  extra?: ReactNode;
}

function Subnet({ name, server, guard, route, extra }: SubnetProps) {
  return (
    <div className="flex flex-col gap-3 rounded-[5px] border-2 border-dashed border-ink-1 bg-paper p-3">
      <p>{name}</p>
      <div className="rounded-[14px] border-2 border-ink-1 px-3 pb-3 pt-1.5">
        <p>{guard}</p>
        <p className="mt-1.5 rounded-[4px] bg-ink-1 px-3 py-2 text-center text-ink-inverse">{server}</p>
      </div>
      {extra}
      <div className="mt-auto border-t border-line-2 pt-2">{route}</div>
    </div>
  );
}

export default function VpcDiagram() {
  return (
    <DiagramFigure title="Inside a VPC" nodes={nodes}>
      {(part) => (
        <div>
          <p className="text-center">The internet</p>
          <span aria-hidden="true" className="mx-auto block h-5 w-0 border-l-3 border-ink-1" />
          <div className="rounded-control border-2 border-ink-1 bg-domain-card p-3 pt-0 sm:p-4 sm:pt-0">
            <p className="-mt-0.5 text-center">
              <span className="inline-block rounded-b-[6px] border-2 border-ink-1 bg-paper px-2 py-1">
                {part("internet-gateway")}
              </span>
            </p>
            <p className="mb-3 mt-1 sm:-mt-6">{part("vpc", "Your VPC")}</p>
            <div className="grid gap-4 sm:grid-cols-2">
              <Subnet
                name={part("public-subnet")}
                server="Web server"
                guard={part("security-group")}
                extra={
                  <p className="rounded-[5px] border-2 border-ink-1 px-2 py-1.5 text-center">{part("nat-gateway")}</p>
                }
                route={<>{part("route-table")} sends internet traffic to the internet gateway</>}
              />
              <Subnet
                name={part("private-subnet")}
                server="Database"
                guard={<span className="t-label px-1">Security group</span>}
                route={
                  <>
                    <span className="t-label px-1">Route table</span> sends internet traffic to the NAT gateway
                  </>
                }
              />
            </div>
            <p className="mt-3">
              A {part("network-acl", "network ACL")} checks whatever crosses a dashed line.
            </p>
          </div>
        </div>
      )}
    </DiagramFigure>
  );
}

// The inline knowledge-check datum the lesson embeds after the diagram. Single
// answer, stable content-named option ids, no option-letter or positional
// phrasing; the explanation names option CONTENT. Traces to the VPC user guide.
const vpcCheck: KnowledgeCheckDatum = {
  prompt: "What actually makes a subnet in a VPC public rather than private?",
  options: [
    {
      id: "route-to-igw",
      text: "Its route table sends internet-bound traffic to an internet gateway; remove that route and the same subnet is private.",
    },
    {
      id: "nat-makes-public",
      text: "A NAT gateway is attached to it, which lets the internet open connections to its instances.",
    },
    {
      id: "spans-all-azs",
      text: "It is stretched across every Availability Zone in the Region instead of sitting in one.",
    },
    {
      id: "stateful-security-group",
      text: "A stateful security group is applied to it, which is what opens it to the internet.",
    },
  ],
  correct: ["route-to-igw"],
  explanation:
    "A subnet is public only because its route table routes internet-bound traffic to an internet gateway; without that route the same subnet is private. A NAT gateway gives a private subnet outbound-only access and never lets the internet start a connection in, a subnet must reside in a single Availability Zone, and a security group filters at the instance level rather than making a subnet public.",
  reference: {
    label: "AWS: What is Amazon VPC?",
    url: "https://docs.aws.amazon.com/vpc/latest/userguide/what-is-amazon-vpc.html",
  },
};

export const meta = {
  lessonSlug: "vpc-networking",
  check: vpcCheck,
};
