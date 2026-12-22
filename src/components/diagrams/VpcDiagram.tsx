import type { ReactNode } from "react";
import DiagramFigure, { type DiagramNode } from "@/components/diagrams/DiagramFigure";
import type { KnowledgeCheckDatum } from "@/components/diagrams/KnowledgeCheck";

// One VPC with a public and a private subnet. The NAT gateway is drawn inside the
// public subnet because that is where a public one has to be created.

const nodes: DiagramNode[] = [
  {
    id: "vpc",
    label: "VPC",
    note: "Your own isolated network on AWS. You choose its address range and decide how traffic moves through it.",
  },
  {
    id: "public-subnet",
    label: "Public subnet",
    note: "A range of addresses in one Availability Zone. Its route table sends internet traffic to an internet gateway, so this is the place for things people connect to directly, such as a web server.",
  },
  {
    id: "private-subnet",
    label: "Private subnet",
    note: "A range of addresses in one Availability Zone, with no route to an internet gateway. The outside cannot reach it directly, so it is the place for a database.",
  },
  {
    id: "route-table",
    label: "Route table",
    note: "The rules that say where the traffic of a subnet goes. Send internet traffic to an internet gateway, and the subnet is public. Take that route away, and it is private.",
  },
  {
    id: "internet-gateway",
    label: "Internet gateway",
    note: "Connects the VPC to the internet, in both directions, for resources with public addresses.",
  },
  {
    id: "nat-gateway",
    label: "NAT gateway",
    note: "Lets instances in a private subnet reach the internet, for example to download updates. Nobody outside can start a connection to them. It sits in the public subnet and passes the traffic on to the internet gateway.",
  },
  {
    id: "security-group",
    label: "Security group",
    note: "A firewall for a resource, such as an instance. It is stateful, so the reply to an allowed request gets through automatically.",
  },
  {
    id: "network-acl",
    label: "Network ACL",
    note: "A firewall for a whole subnet, with allow and deny rules. It is stateless, so a reply needs a rule of its own.",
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

const vpcCheck: KnowledgeCheckDatum = {
  prompt: "What makes a subnet in a VPC public?",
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
    "A subnet is public because its route table sends internet traffic to an internet gateway. Without that route the same subnet is private. A NAT gateway only lets traffic out, a subnet always sits in a single Availability Zone, and a security group filters traffic for an instance.",
  reference: {
    label: "AWS: What is Amazon VPC?",
    url: "https://docs.aws.amazon.com/vpc/latest/userguide/what-is-amazon-vpc.html",
  },
};

export const meta = {
  lessonSlug: "vpc-networking",
  check: vpcCheck,
};
