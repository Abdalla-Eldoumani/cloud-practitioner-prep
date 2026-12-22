import { CLUES } from "@/data/clues";
import { ALL_QUESTIONS } from "@/data/questions";
import { ALL_RUNS } from "@/data/runs";

// The whole bank as one file. The pages that draw from all of it fetch this once
// instead of each carrying its own copy, and the service worker keeps it for
// offline use.
export function GET() {
  const taughtBy = Object.fromEntries(
    ALL_RUNS.flatMap((run) =>
      [...run.cards.flatMap((c) => c.ask ?? []), ...run.again, ...run.test].map((id) => [
        id,
        { slug: run.slug, title: run.title },
      ]),
    ),
  );
  return Response.json({ questions: ALL_QUESTIONS, clues: CLUES, taughtBy });
}
