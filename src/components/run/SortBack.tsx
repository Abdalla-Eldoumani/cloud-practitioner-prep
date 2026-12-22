import { useEffect, useState } from "react";
import { shuffle } from "@/lib/exam";
import type { SortExercise } from "@/lib/types";

interface Props {
  sort: SortExercise;
  // Set once the sort is finished: how many items went into the wrong pile first.
  misses?: number;
  onDone: (misses: number) => void;
}

// Put one item at a time into a pile. A wrong one goes to the end of the line and
// comes round again, so the sort always ends with everything in its place.
export default function SortBack({ sort, misses, onDone }: Props) {
  const [line, setLine] = useState(() => shuffle(sort.items.map((_, i) => i)));
  const [missed, setMissed] = useState<readonly number[]>([]);
  const [last, setLast] = useState<{ item: number; right: boolean } | null>(null);
  const finished = misses !== undefined;
  const now = line[0];

  function place(bin: number) {
    if (finished || now === undefined) return;
    const right = sort.items[now].bin === bin;
    const rest = line.slice(1);
    const nowMissed = right || missed.includes(now) ? missed : [...missed, now];
    setMissed(nowMissed);
    setLast({ item: now, right });
    setLine(right ? rest : [...rest, now]);
    if (right && rest.length === 0) onDone(nowMissed.length);
  }

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      const n = Number(e.key);
      if (e.metaKey || e.ctrlKey || e.altKey || e.repeat || !(n >= 1 && n <= sort.bins.length)) return;
      e.preventDefault();
      place(n - 1);
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  if (finished) {
    const right = sort.items.length - misses;
    return (
      <>
        <p className="t-stem">
          {misses === 0 ? "All of them, first time." : `${right} of ${sort.items.length} right first time.`}
        </p>
        <dl className="mt-4 grid gap-x-6 gap-y-4 sm:grid-cols-2">
          {sort.bins.map((bin, b) => (
            <div key={bin}>
              <dt className="t-label border-b-2 border-margin pb-1 font-bold">{bin}</dt>
              {sort.items
                .filter((item) => item.bin === b)
                .map((item) => (
                  <dd key={item.text} className="border-b border-line-1 py-1.5 leading-snug">
                    {item.text}
                  </dd>
                ))}
            </div>
          ))}
        </dl>
      </>
    );
  }

  const item = sort.items[now];
  const before = last && sort.items[last.item];
  return (
    <>
      <div className="flex items-baseline justify-between gap-4">
        <p className="t-stem">{sort.prompt}</p>
        <p className="t-small shrink-0 text-ink-2">{line.length === 1 ? "Last one" : `${line.length} left`}</p>
      </div>
      <p
        key={`${now}-${line.length}-${missed.length}`}
        aria-live="polite"
        className="deal t-title mt-5 flex min-h-28 items-center rounded-[4px] border-2 border-ink-1 px-5 py-4 leading-tight"
      >
        {item.text}
      </p>
      <div className="mt-3 grid gap-2.5 min-[22rem]:grid-cols-2">
        {sort.bins.map((bin, b) => (
          <button
            key={bin}
            type="button"
            onClick={() => place(b)}
            className="t-label flex min-h-14 items-center gap-3 rounded-[7px] border-[1.5px] border-line-2 px-3 py-2.5 text-left transition-colors hover:border-ink-1 max-sm:text-base sm:px-3.5"
          >
            <span className="grid size-[1.625rem] shrink-0 place-items-center rounded-[5px] border-[1.5px] border-line-2 text-[0.875rem] font-bold leading-none text-ink-2 max-sm:hidden">
              {b + 1}
            </span>
            {bin}
          </button>
        ))}
      </div>
      <p aria-live="polite" className="mt-4 min-h-[4.5rem]">
        {last && before && (
          <span key={`${last.item}-${line.length}`} className="rise block">
            <b className={last.right ? "text-ok" : "text-err"}>
              {last.right ? "Right." : `No, it goes under ${sort.bins[before.bin]}.`}
            </b>{" "}
            {before.why}
            {!last.right && " It comes round again."}
          </span>
        )}
      </p>
    </>
  );
}
