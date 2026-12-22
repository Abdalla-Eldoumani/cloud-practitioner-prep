import { useEffect, useState } from "react";
import { shuffle } from "@/lib/exam";
import { togglePick } from "@/lib/run";
import { Options } from "@/components/run/parts";

// One question inside a lesson. It keeps nothing: reload the page and it is new.
// Correctness compares ids, because the options are shuffled on every visit.

export interface KnowledgeCheckDatum {
  prompt: string;
  options: { id: string; text: string }[];
  correct: string[]; // option ids; two or more make it a multiple-answer question
  explanation: string;
  reference?: { label: string; url: string };
}

export default function KnowledgeCheck({ prompt, options, correct, explanation, reference }: KnowledgeCheckDatum) {
  // Empty until mounted: the server cannot know the order this visit will get.
  const [order, setOrder] = useState<string[]>([]);
  const [picked, setPicked] = useState<string[]>([]);
  const [revealed, setRevealed] = useState(false);
  useEffect(() => setOrder(shuffle(options.map((o) => o.id))), [options]);

  const many = correct.length > 1;
  const right = picked.length === correct.length && correct.every((id) => picked.includes(id));

  function pick(id: string) {
    setPicked(togglePick(picked, id, correct.length));
    if (!many) setRevealed(true);
  }

  return (
    <div className="not-prose card card-outlined my-8! px-5 py-6 text-[1.0625rem] leading-normal sm:px-7">
      <p className="t-stem">{prompt}</p>
      <Options
        question={{ type: many ? "multi" : "single", options, correct }}
        order={order}
        picked={picked}
        revealed={revealed}
        onPick={pick}
      />
      {many && !revealed && (
        <button
          type="button"
          disabled={picked.length !== correct.length}
          onClick={() => setRevealed(true)}
          className="btn btn-primary mt-5"
        >
          {picked.length === correct.length ? "Check" : `Pick ${correct.length}`}
        </button>
      )}
      <div aria-live="polite">
        {revealed && (
          <div className="rise mt-5">
            <p className="t-sub pb-0.5">{right ? "Right." : "Not this one."}</p>
            <p>{explanation}</p>
            {reference && (
              <p className="t-small mt-3 text-ink-2">
                <a className="link" href={reference.url} rel="noopener" target="_blank">
                  AWS on this
                </a>
              </p>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
