import { serviceById } from "@/data/services/index";
import {
  CATEGORY_COLUMNS,
  type CategoryColumn,
  type ResolvedCategory,
} from "@/components/diagrams/core-services-columns";

// Look the drawing's services up in the catalog while the site is built. An id
// that does not exist, or a row that mixes two categories, stops the build. Only
// the names and notes below reach the browser, never the catalog.

function resolveEntry(id: string) {
  const entry = serviceById(id);
  if (entry === undefined) {
    throw new Error(
      `core-services map: service id "${id}" does not resolve to a catalog entry; every label must come from the verified catalog.`,
    );
  }
  return entry;
}

function resolveGroup(ids: CategoryColumn): ResolvedCategory {
  const entries = ids.map(resolveEntry);
  const category = entries[0].category;
  for (const entry of entries) {
    if (entry.category !== category) {
      throw new Error(
        `core-services map: column [${ids.join(", ")}] mixes catalog categories ("${entry.category}" vs "${category}"); every service in a column must share one verified category.`,
      );
    }
  }
  return {
    category,
    services: entries.map((entry) => ({
      id: entry.id,
      name: entry.name,
      note: entry.purpose,
    })),
  };
}

// Called in the lesson, and passed to the drawing as a prop.
export function buildCoreServicesGroups(): ResolvedCategory[] {
  return CATEGORY_COLUMNS.map(resolveGroup);
}
