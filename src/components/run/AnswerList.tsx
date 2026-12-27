import type { Question } from "@/lib/types";
import { Options, Stem, Why } from "./parts";

export interface Answered {
  question: Question;
  order: readonly string[];
  picked: readonly string[];
}

interface Props {
  answers: readonly Answered[];
  clues: Record<string, string[]>;
  taughtBy: Record<string, { slug: string; title: string }>;
}

// Questions already answered, each with the right answer, the words that point to
// it, and the run that teaches it.
export default function AnswerList({ answers, clues, taughtBy }: Props) {
  return (
    <ol className="grid gap-5">
      {answers.map(({ question, order, picked }) => {
        const run = taughtBy[question.id];
        return (
          <li key={question.id} className="card card-outlined px-5 py-6 sm:px-8.5">
            <Stem question={question} clues={clues[question.id] ?? []} />
            <Options question={question} order={order} picked={picked} revealed onPick={() => {}} />
            {picked.length === 0 && <p className="mt-4 font-bold">You left this one empty.</p>}
            <div className="mt-4">
              <Why question={question} picked={picked}>
                {run && (
                  <a className="link" href={`/run/${run.slug}`}>
                    The run: {run.title}
                  </a>
                )}
              </Why>
            </div>
          </li>
        );
      })}
    </ol>
  );
}
