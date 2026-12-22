import DiagramFigure, { type DiagramNode } from "@/components/diagrams/DiagramFigure";
import type { KnowledgeCheckDatum } from "@/components/diagrams/KnowledgeCheck";

// One Region with its zones, and the edge locations outside it. "At least three"
// is the number AWS promises for a Region; any exact count goes out of date.

const nodes: DiagramNode[] = [
  {
    id: "region",
    label: "Region",
    note: "A separate geographic area where AWS keeps data centers. You choose the Region your resources run in, and they stay there unless you move them.",
  },
  {
    id: "az",
    label: "Availability Zone",
    note: "One or more data centers with their own power, networking, and connectivity, in separate buildings. The zones of a Region are many kilometers apart, so one event is unlikely to hit two of them.",
  },
  {
    id: "interconnect",
    label: "Links between the zones",
    note: "The zones of a Region are joined by fast, low-latency networking. That is what lets one application run in several zones at once and carry on when one of them fails.",
  },
  {
    id: "edge",
    label: "Edge location",
    note: "One of a much larger set of sites outside the Regions. Amazon CloudFront keeps copies of content there, so people get it from somewhere close by.",
  },
];

const BUILDINGS = [
  [16, 24],
  [22, 14, 18],
  [20, 26],
];

export default function RegionsAzDiagram() {
  return (
    <DiagramFigure title="A Region, its zones, and the edge" nodes={nodes}>
      {(part) => (
        <div className="grid gap-5 sm:grid-cols-[1fr_11.5rem]">
          <div className="rounded-control border-2 border-ink-1 bg-domain-card p-3 sm:p-4">
            <p>
              {part("region", "AWS Region")}{" "}
              <span className="inline-block">for example Canada West (Calgary)</span>
            </p>
            <div className="relative mt-3 grid grid-cols-3 gap-4 sm:gap-6">
              <span aria-hidden="true" className="absolute inset-x-4 top-1/2 border-t-3 border-ink-1" />
              {BUILDINGS.map((heights, i) => (
                <div key={i} className="relative rounded-[5px] border-2 border-ink-1 bg-paper px-1 pb-0 pt-2 text-center">
                  <p>Zone {"ABC"[i]}</p>
                  <div aria-hidden="true" className="mt-3 flex items-end justify-center gap-1">
                    {heights.map((h, b) => (
                      <span key={b} className="w-4 bg-ink-1" style={{ height: h }} />
                    ))}
                  </div>
                </div>
              ))}
            </div>
            <p className="mt-3 flex flex-wrap items-baseline justify-between gap-x-4">
              <span>At least three {part("az", "Availability Zones")}</span>
              {part("interconnect", "fast links")}
            </p>
          </div>
          <div className="flex flex-col justify-between gap-3 rounded-control border-2 border-dashed border-ink-1 p-3 sm:p-4">
            <p>{part("edge", "Edge locations")}</p>
            <div aria-hidden="true" className="flex flex-wrap gap-2.5">
              {Array.from({ length: 14 }, (_, i) => (
                <span key={i} className="size-2.5 rounded-full bg-ink-1" />
              ))}
            </div>
            <p>In many more cities, outside every Region</p>
          </div>
        </div>
      )}
    </DiagramFigure>
  );
}

// The inline knowledge-check datum the lesson embeds after the diagram. Single
// answer, stable option ids, no option-letter or positional phrasing; the
// explanation names option CONTENT. Traces to the Regions/AZs AWS page.
const regionsAzCheck: KnowledgeCheckDatum = {
  prompt:
    "How does AWS organize Regions and Availability Zones, and where do edge locations fit?",
  options: [
    {
      id: "region-contains-azs",
      text: "A Region is a geographic area containing a minimum of three isolated Availability Zones, while edge locations are a separate layer outside Regions used by CloudFront.",
    },
    {
      id: "az-contains-regions",
      text: "An Availability Zone is a geographic area that contains several Regions, and edge locations live inside each Region.",
    },
    {
      id: "az-single-datacenter-only",
      text: "Each Availability Zone is exactly one data center, and a Region always has precisely two of them.",
    },
    {
      id: "edge-replaces-regions",
      text: "Edge locations replace Regions for compute, so a workload runs in an edge location instead of an Availability Zone.",
    },
  ],
  correct: ["region-contains-azs"],
  explanation:
    "A Region is a geographic area made up of a minimum of three isolated, physically separate Availability Zones, and each AZ is one or more discrete data centers. Edge locations are a separate, larger network outside the Regions that CloudFront uses to cache content close to users.",
  reference: {
    label: "AWS: Regions and Availability Zones",
    url: "https://aws.amazon.com/about-aws/global-infrastructure/regions_az/",
  },
};

export const meta = {
  lessonSlug: "global-infrastructure-and-resilience",
  check: regionsAzCheck,
};
