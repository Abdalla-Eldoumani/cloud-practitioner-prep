import { useState } from "react";
import DiagramFigure, { type DiagramNode } from "@/components/diagrams/DiagramFigure";
import type { KnowledgeCheckDatum } from "@/components/diagrams/KnowledgeCheck";

// A load balancer in front of a group that grows and shrinks. The reader changes
// the number of visitors and watches the group follow, up to its limits.

const nodes: DiagramNode[] = [
  {
    id: "load-balancer",
    label: "Load balancer",
    note: "The single point of contact for clients. It automatically distributes incoming traffic across multiple targets, such as EC2 instances, in one or more Availability Zones, monitors the health of its registered targets, and routes traffic only to the healthy targets.",
  },
  {
    id: "asg",
    label: "Auto Scaling group",
    note: "Holds the group between a minimum it never goes below and a maximum it never goes above, at a desired capacity it tries to hold. It balances instances evenly across the Availability Zones as the group scales, and replaces terminated or impaired instances to maintain the desired capacity.",
  },
  {
    id: "min-desired-max",
    label: "Minimum, desired, maximum",
    note: "The minimum is the size the group never drops below, the maximum is the size it never exceeds, and the desired capacity is the number of instances the group ensures it has between them.",
  },
  {
    id: "scaling-policy",
    label: "Scaling policy",
    note: "A policy on a metric drives dynamic scaling: it scales out to add instances when demand rises and scales in to remove them when demand falls, keeping capacity tracking demand within the minimum and maximum.",
  },
  {
    id: "register",
    label: "Joining the load balancer",
    note: "Instances launched by Auto Scaling are automatically registered with the load balancer, and instances that are terminated are automatically de-registered, so traffic always flows to current, healthy capacity.",
  },
];

const MIN = 2;
const MAX = 6;
const PER_SERVER = 100;
const BUSIEST = 800;

export default function AutoscalingDiagram() {
  const [visitors, setVisitors] = useState(400);
  const wanted = Math.ceil(visitors / PER_SERVER);
  const running = Math.min(MAX, Math.max(MIN, wanted));

  return (
    <DiagramFigure title="A group that follows the crowd" nodes={nodes}>
      {(part) => (
        <div>
          <div className="flex items-center justify-center gap-3">
            <button
              type="button"
              aria-label="Fewer visitors"
              disabled={visitors === 0}
              onClick={() => setVisitors(visitors - PER_SERVER)}
              className="btn btn-secondary size-11 min-h-0 p-0 text-2xl"
            >
              &minus;
            </button>
            <p className="t-label min-w-32 text-center tabular-nums" aria-live="polite">
              {visitors} visitors
            </p>
            <button
              type="button"
              aria-label="More visitors"
              disabled={visitors === BUSIEST}
              onClick={() => setVisitors(visitors + PER_SERVER)}
              className="btn btn-secondary size-11 min-h-0 p-0 text-2xl"
            >
              +
            </button>
          </div>
          <span aria-hidden="true" className="mx-auto mt-2 block h-5 w-0 border-l-3 border-ink-1" />
          <p className="mx-auto max-w-72 rounded-control border-2 border-ink-1 bg-domain-card px-3 py-2 text-center">
            {part("load-balancer")}
          </p>
          <span aria-hidden="true" className="mx-auto block h-5 w-0 border-l-3 border-ink-1" />
          <div className="rounded-control border-2 border-ink-1 p-3 sm:p-4">
            <p className="flex flex-wrap justify-between gap-x-4">
              {part("asg")}
              <span className="tabular-nums">
                {part("min-desired-max", `${MIN} at least, ${running} now, ${MAX} at most`)}
              </span>
            </p>
            <div className="mt-3 grid grid-cols-2 gap-3">
              {["A", "B"].map((zone, z) => (
                <div key={zone} className="rounded-[5px] border-2 border-dashed border-ink-1 p-2.5">
                  <p>Zone {zone}</p>
                  <div className="mt-2 grid grid-cols-3 gap-1.5">
                    {Array.from({ length: MAX / 2 }, (_, i) => (
                      <span
                        key={i}
                        className={`h-9 rounded-[4px] border-2 transition-colors duration-200 ${
                          i * 2 + z < running ? "border-ink-1 bg-ink-1" : "border-line-2"
                        }`}
                      />
                    ))}
                  </div>
                </div>
              ))}
            </div>
            <p className="mt-3">
              {wanted > MAX
                ? "The group is at its maximum. It will not grow past it, however busy it gets."
                : wanted < MIN
                  ? "Hardly anyone is here, but the group never drops below its minimum."
                  : "A server for every hundred visitors, spread over both zones."}
            </p>
            <p className="mt-1">
              The {part("scaling-policy", "scaling policy")} decides when to add or remove one, and a new server{" "}
              {part("register", "joins the load balancer")} by itself.
            </p>
          </div>
        </div>
      )}
    </DiagramFigure>
  );
}

// The inline knowledge-check datum the lesson embeds after the diagram. Single
// answer, stable content-named option ids, no option-letter or positional
// phrasing; the explanation names option CONTENT. Traces to the EC2 Auto Scaling
// user guide.
const autoscalingCheck: KnowledgeCheckDatum = {
  prompt:
    "In an Auto Scaling group, what do the minimum, desired, and maximum settings do?",
  options: [
    {
      id: "floor-target-ceiling",
      text: "The minimum is the size the group never drops below, the maximum is the size it never exceeds, and the desired capacity is the number of instances it tries to hold between them.",
    },
    {
      id: "desired-is-a-hard-cap",
      text: "The desired capacity is a hard ceiling the group can never go above, making the maximum setting unnecessary.",
    },
    {
      id: "minimum-is-per-az-only",
      text: "The minimum applies to one Availability Zone at a time, so the group ignores it whenever it spans more than one zone.",
    },
    {
      id: "maximum-forces-constant-size",
      text: "Setting a maximum forces the group to run that exact number of instances at all times, with no scaling in.",
    },
  ],
  correct: ["floor-target-ceiling"],
  explanation:
    "The minimum is the floor the group never goes below, the maximum is the ceiling it never goes above, and the desired capacity is the number of instances Auto Scaling ensures it holds between them, replacing impaired instances to keep that capacity. The desired capacity is not a ceiling, the minimum and maximum apply to the whole group rather than one Availability Zone, and a maximum sets an upper bound rather than forcing a constant size.",
  reference: {
    label: "AWS: What is Amazon EC2 Auto Scaling?",
    url: "https://docs.aws.amazon.com/autoscaling/ec2/userguide/what-is-amazon-ec2-auto-scaling.html",
  },
};

export const meta = {
  lessonSlug: "scaling-and-load-balancing",
  check: autoscalingCheck,
};
