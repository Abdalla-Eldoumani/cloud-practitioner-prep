import { getCollection } from "astro:content";
import { ALL_RUNS } from "@/data/runs";
import { ALL_SERVICES } from "@/data/services";
import { NAV_TARGETS, buildLessonIndex, buildRunIndex, buildServiceIndex } from "@/lib/navigation";

// Everything the search box can find, fetched the first time it opens.
export async function GET() {
  return Response.json([
    ...NAV_TARGETS,
    ...buildRunIndex(ALL_RUNS),
    ...buildLessonIndex(await getCollection("lessons")),
    ...buildServiceIndex(ALL_SERVICES),
  ]);
}
