import DiagramFigure, { type DiagramNode } from "@/components/diagrams/DiagramFigure";
import {
  CORE_SERVICE_IDS,
  coreServicesCheck,
  type ResolvedCategory,
} from "@/components/diagrams/core-services-columns";

// The categories the exam keeps coming back to, with a service or two from each.
// The lesson looks the names up in the catalog and passes them in, so the catalog
// itself never reaches the browser and a name here cannot drift from it.
export default function CoreServicesDiagram({ groups }: { groups: ResolvedCategory[] }) {
  const nodes: DiagramNode[] = groups.flatMap((group) =>
    group.services.map((service) => ({ id: service.id, label: service.name, note: service.note })),
  );

  return (
    <DiagramFigure title="The names you will meet first" nodes={nodes}>
      {(part) => (
        <dl>
          {groups.map((group) => (
            <div
              key={group.category}
              className="grid gap-x-5 gap-y-1 border-b border-rule py-2.5 first:pt-0 last:border-0 last:pb-0 sm:grid-cols-[13rem_1fr]"
            >
              <dt className="px-1 py-0.5">{group.category}</dt>
              <dd className="flex flex-wrap gap-x-6 gap-y-1">
                {group.services.map((service) => (
                  <span key={service.id}>{part(service.id)}</span>
                ))}
              </dd>
            </div>
          ))}
        </dl>
      )}
    </DiagramFigure>
  );
}

// Read by the diagram check. The ids carry no catalog import, for the reason above.
export const meta = {
  lessonSlug: "ec2-fundamentals",
  check: coreServicesCheck,
  serviceIds: CORE_SERVICE_IDS,
};
