import { useState } from "react";
import DiagramFigure, { type DiagramNode } from "@/components/diagrams/DiagramFigure";
import type { KnowledgeCheckDatum } from "@/components/diagrams/KnowledgeCheck";

// Who looks after what, for three services. Going from EC2 to RDS to S3, one job
// after another moves from the customer's side to AWS's.

const nodes: DiagramNode[] = [
  {
    id: "customer-in",
    label: "Security in the cloud",
    note: "Your side: what you put on AWS and how you set it up. How much that is depends on the service you pick.",
  },
  {
    id: "aws-of",
    label: "Security of the cloud",
    note: "The AWS side: the hardware, software, networking, and buildings that run every AWS service, in every Region, Availability Zone, and edge location.",
  },
  {
    id: "data",
    label: "Your data",
    note: "Always yours, with every service. You classify it, and you choose how it is encrypted.",
  },
  {
    id: "iam",
    label: "IAM permissions",
    note: "Always yours, with every service. You decide which people and programs get in, and what they may do.",
  },
  {
    id: "firewall",
    label: "Security group rules",
    note: "The firewall is provided by AWS, but its rules are yours: you say what traffic may reach your resources.",
  },
  {
    id: "software",
    label: "Your own software",
    note: "Whatever you install on an EC2 instance is yours to keep up to date.",
  },
  {
    id: "database",
    label: "The database engine",
    note: "On Amazon RDS, AWS patches the database software. Install the same database on an EC2 instance and the job is yours again.",
  },
  {
    id: "os",
    label: "The operating system",
    note: "On Amazon EC2 you patch the guest operating system. On managed services such as Amazon RDS and Amazon S3, AWS does.",
  },
  {
    id: "hardware",
    label: "Hardware and buildings",
    note: "Always AWS: servers, storage, networking, power, cooling, and the doors of the data center.",
  },
];

const SERVICES = [
  { name: "Amazon EC2", you: ["data", "iam", "firewall", "software", "os"], aws: ["hardware"] },
  { name: "Amazon RDS", you: ["data", "iam", "firewall"], aws: ["database", "os", "hardware"] },
  { name: "Amazon S3", you: ["data", "iam"], aws: ["os", "hardware"] },
];

export default function SharedResponsibilityDiagram() {
  const [picked, setPicked] = useState(0);
  const service = SERVICES[picked];

  return (
    <DiagramFigure title="Who looks after what?" nodes={nodes}>
      {(part) => {
        const side = (ids: string[]) => (
          <ul className="mt-2 grid gap-2">
            {ids.map((id) => (
              <li key={`${picked}-${id}`} className="rise rounded-[5px] border-2 border-ink-1 bg-paper px-1.5 py-1.5 text-center">
                {part(id)}
              </li>
            ))}
          </ul>
        );
        return (
          <div>
            <div role="group" aria-label="Service" className="mb-4 flex flex-wrap justify-center gap-2">
              {SERVICES.map((s, i) => (
                <button
                  key={s.name}
                  type="button"
                  aria-pressed={i === picked}
                  onClick={() => setPicked(i)}
                  className={`btn min-h-11 px-4 text-base ${i === picked ? "btn-primary" : "btn-secondary"}`}
                >
                  {s.name}
                </button>
              ))}
            </div>
            <div className="grid min-h-80 grid-cols-2 gap-3">
              <div className="rounded-control bg-domain-card p-2.5 sm:p-4">
                <p className="t-sub text-center">You</p>
                <p className="text-center">{part("customer-in", "security in the cloud")}</p>
                {side(service.you)}
              </div>
              <div className="rounded-control bg-ground-3 p-2.5 sm:p-4">
                <p className="t-sub text-center">AWS</p>
                <p className="text-center">{part("aws-of", "security of the cloud")}</p>
                {side(service.aws)}
              </div>
            </div>
          </div>
        );
      }}
    </DiagramFigure>
  );
}

// The inline knowledge-check: classify an item to the correct side. Single
// answer, stable option ids, no option-letter or positional phrasing; the
// explanation names option CONTENT. Traces to the Shared Responsibility page.
const sharedResponsibilityCheck: KnowledgeCheckDatum = {
  prompt:
    "On Amazon EC2, who is responsible for installing operating-system security patches on the instance?",
  options: [
    {
      id: "customer-ec2-os",
      text: "The customer, because patching the guest operating system on an EC2 instance is security in the cloud.",
    },
    {
      id: "aws-all-patching",
      text: "AWS, because AWS patches every operating system for every service it offers.",
    },
    {
      id: "no-one-managed",
      text: "No one, since EC2 instances do not run an operating system that needs patching.",
    },
    {
      id: "split-evenly",
      text: "AWS and the customer split every patch evenly, because the model is always a fixed fifty-fifty division.",
    },
  ],
  correct: ["customer-ec2-os"],
  explanation:
    "Patching the guest operating system on an EC2 instance is the customer's job: it is security in the cloud. AWS runs the host and hypervisor, but because EC2 is treated as infrastructure, the OS, its patches, the firewall configuration, and the software on it are the customer's responsibility. On a managed service such as Amazon RDS, AWS handles the underlying OS and engine patching instead, which shows the line moving with the service.",
  reference: {
    label: "AWS: Shared Responsibility Model",
    url: "https://aws.amazon.com/compliance/shared-responsibility-model/",
  },
};

export const meta = {
  lessonSlug: "shared-responsibility-model",
  check: sharedResponsibilityCheck,
};
