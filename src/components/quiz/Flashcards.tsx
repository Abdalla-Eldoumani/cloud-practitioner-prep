import { useEffect, useRef, useState } from "react";
import { useStore } from "@nanostores/react";
import { cardKey, dealHand } from "@/lib/flashcards";
import { $progress, setFlashcardStatus } from "@/lib/store";
import type { ServiceEntry } from "@/lib/types";
import { Stage, StageBar, type Mark } from "@/components/run/parts";

const TITLE = "Flashcards";
const HAND = 15;

export type ServiceCard = Pick<ServiceEntry, "id" | "name" | "shortName" | "purpose" | "whenToUse" | "reference">;

// One service per card. You say what it does, turn it over, and mark yourself.
export default function Flashcards({ services }: { services: ServiceCard[] }) {
  const saved = useStore($progress).flashcards;
  const [hand, setHand] = useState<ServiceCard[]>([]);
  const [marks, setMarks] = useState<Mark[]>([]);
  const [at, setAt] = useState(0);
  const [turned, setTurned] = useState(false);
  const main = useRef<HTMLButtonElement>(null);

  function deal() {
    const next = dealHand(services, $progress.get().flashcards, HAND);
    setHand(next);
    setMarks(next.map(() => "open"));
    setAt(0);
    setTurned(false);
    window.scrollTo({ top: 0 });
  }
  // Dealt in the browser, where the marks from last time are.
  // eslint-disable-next-line react-hooks/exhaustive-deps
  useEffect(deal, []);

  const card = hand[at];
  const over = hand.length > 0 && at === hand.length;

  function show(i: number) {
    setAt(i);
    setTurned(marks[i] !== undefined && marks[i] !== "open");
  }

  function mark(knew: boolean) {
    setFlashcardStatus(cardKey(card), knew ? "known" : "learning");
    setMarks(marks.map((m, i) => (i === at ? (knew ? "right" : "missed") : m)));
    setAt(at + 1);
    setTurned(marks[at + 1] !== undefined && marks[at + 1] !== "open");
  }

  useEffect(() => {
    if (at > 0 || turned) main.current?.focus({ preventScroll: true });
  }, [at, turned]);

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.metaKey || e.ctrlKey || e.altKey || e.repeat || !card) return;
      if (document.querySelector('[aria-modal="true"]:not([hidden])')) return;
      if (turned && (e.key === "1" || e.key === "2")) {
        e.preventDefault();
        mark(e.key === "2");
      } else if (e.key === "ArrowLeft" && at > 0) {
        e.preventDefault();
        show(at - 1);
      } else if (e.key === "Enter" && !turned && !(e.target as HTMLElement | null)?.closest("button, a")) {
        e.preventDefault();
        setTurned(true);
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  if (over) {
    const knew = marks.filter((m) => m === "right").length;
    const missed = hand.filter((_, i) => marks[i] === "missed");
    return (
      <>
        <StageBar title={TITLE} />
        <Stage>
          <article className="card card-outlined deal">
            <h1 className="card-title">
              You knew {knew} of {hand.length}.
            </h1>
            <div className="px-5 pb-7 pt-5 sm:px-8.5 sm:pb-8">
              <p className="t-lead">
                That makes {saved.known.length} of the {services.length} services on the exam.
              </p>
              {missed.length > 0 && (
                <dl className="mt-5">
                  {missed.map((s) => (
                    <div key={s.id} className="border-b border-rule py-2.5">
                      <dt className="t-label">{s.name}</dt>
                      <dd className="mt-0.5">{s.purpose}</dd>
                    </div>
                  ))}
                </dl>
              )}
              <div className="mt-6 flex flex-wrap gap-2">
                <button type="button" onClick={deal} className="btn btn-primary">
                  {HAND} more
                </button>
                <a href="/" className="btn btn-quiet">
                  Back to the week
                </a>
              </div>
            </div>
          </article>
        </Stage>
      </>
    );
  }

  return (
    <>
      <StageBar
        title={TITLE}
        steps={{
          marks,
          at,
          noun: "Card",
          canShow: (i) => i === 0 || marks[i - 1] !== "open",
          onShow: show,
        }}
      />
      <Stage>
        <h1 className="sr-only">{TITLE}</h1>
        <div className="stack min-h-90 sm:min-h-96" data-left={Math.min(2, Math.max(0, hand.length - 1 - at))} style={{ "--under": "var(--ground-2)" } as React.CSSProperties}>
          {card &&
            (turned ? (
              <article key={`back-${at}`} className="card card-outlined flip" aria-live="polite">
                <h2 className="card-title">{card.name}</h2>
                <div className="ruled">
                  <p>{card.purpose}</p>
                  <p>{card.whenToUse}</p>
                </div>
              </article>
            ) : (
              <article key={`front-${at}`} className="card card-outlined deal grid min-h-90 place-items-center px-6 text-center sm:min-h-96">
                <div>
                  <h2 className="t-page">{card.name}</h2>
                  {card.shortName && !card.name.includes(card.shortName) && (
                    <p className="t-sub mt-2 text-ink-2">{card.shortName}</p>
                  )}
                  <p className="mt-4 text-ink-2">What is it for?</p>
                </div>
              </article>
            ))}
        </div>
        <div className="mt-8 flex flex-wrap items-center gap-2">
          {at > 0 && !turned && (
            <button type="button" onClick={() => show(at - 1)} className="btn btn-quiet -ml-3.5">
              Back
            </button>
          )}
          {card && turned && (
            <a className="link t-small text-ink-2" href={card.reference.url} rel="noopener" target="_blank">
              AWS on this
            </a>
          )}
          <span className="flex-1" />
          {turned ? (
            <>
              <button type="button" onClick={() => mark(false)} className="btn btn-secondary">
                Not yet
              </button>
              <button ref={main} type="button" onClick={() => mark(true)} className="btn btn-primary">
                Knew it
              </button>
            </>
          ) : (
            <button ref={main} type="button" disabled={!card} onClick={() => setTurned(true)} className="btn btn-primary">
              Turn it over
            </button>
          )}
        </div>
        {at === 0 && !turned && (
          <p className="mt-7 max-w-[34rem] text-ink-2">
            Say what it does before you look. The ones you don&apos;t know come up first next time.
          </p>
        )}
      </Stage>
    </>
  );
}
