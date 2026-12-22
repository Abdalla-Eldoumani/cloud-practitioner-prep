import { useId, useState, type ReactNode } from "react";

// The frame every lesson drawing sits in. The drawing itself is ordinary HTML, so
// its words stay readable on a phone, and the names in it are buttons: tap one
// and the note underneath says what it is. Read without JavaScript, a drawing
// still shows every name.

export interface DiagramNode {
  id: string;
  label: string;
  note: string;
}

// Draws the name of one part, as a button.
export type Part = (id: string, text?: ReactNode) => ReactNode;

interface Props {
  title: string;
  nodes: readonly DiagramNode[];
  children: (part: Part) => ReactNode;
}

export default function DiagramFigure({ title, nodes, children }: Props) {
  const id = useId();
  const [active, setActive] = useState<string | null>(null);
  const shown = nodes.find((n) => n.id === active);

  const part: Part = (partId, text) => (
    <button
      type="button"
      aria-pressed={active === partId}
      aria-controls={`${id}-note`}
      onClick={() => setActive(active === partId ? null : partId)}
      className={`t-label rounded-[4px] px-1 py-0.5 text-center underline decoration-dotted decoration-2 underline-offset-4 ${
        active === partId ? "bg-[var(--marker)] text-[var(--marker-ink)] no-underline" : "hover:decoration-solid"
      }`}
    >
      {text ?? nodes.find((n) => n.id === partId)!.label}
    </button>
  );

  return (
    <figure aria-labelledby={`${id}-title`} className="not-prose card card-outlined my-8!">
      <figcaption id={`${id}-title`} className="t-sub border-b-2 border-margin px-5 pb-2.5 pt-5 sm:px-7">
        {title}
      </figcaption>
      <div className="px-3 py-5 text-base leading-snug sm:px-7 sm:py-6">{children(part)}</div>
      <p id={`${id}-note`} role="status" className="min-h-24 border-t border-line-1 px-5 py-4 text-[1.0625rem] leading-normal sm:px-7">
        {shown ? (
          <>
            <b>{shown.label}.</b> {shown.note}
          </>
        ) : (
          <span className="text-ink-2">Tap an underlined name to see what it does.</span>
        )}
      </p>
    </figure>
  );
}
