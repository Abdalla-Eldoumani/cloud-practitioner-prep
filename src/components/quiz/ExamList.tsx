import { useEffect, useRef } from "react";
import { useModalDialog } from "@/components/navigation/useModalDialog";
import type { SavedExam } from "@/lib/exam-save";

interface Props {
  exam: SavedExam;
  open: ReadonlySet<string>;
  at: number;
  onShow: (at: number) => void;
  onClose: () => void;
  onHandIn: () => void;
}

// Every question of the exam at a glance, and the only place to hand it in, so
// nobody does that without seeing what is still open.
export default function ExamList({ exam, open, at, onShow, onClose, onHandIn }: Props) {
  const dialog = useRef<HTMLDivElement>(null);
  const keep = useRef<HTMLButtonElement>(null);
  useModalDialog({ open: true, dialogRef: dialog, initialFocusRef: keep });
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  const flags = exam.flags.filter((id) => exam.questionIds.includes(id)).length;

  return (
    <div onClick={onClose} className="fixed inset-0 z-50 flex items-end justify-center bg-scrim sm:items-center sm:p-6">
      <div
        ref={dialog}
        role="dialog"
        aria-modal="true"
        aria-labelledby="exam-list"
        onClick={(e) => e.stopPropagation()}
        className="card deal max-h-[92dvh] w-full max-w-[44rem] overflow-y-auto"
      >
        <h2 id="exam-list" className="card-title sm:min-h-0 sm:pt-6">
          {open.size === 0 ? "All answered." : open.size === 1 ? "One is still open." : `${open.size} are still open.`}
        </h2>
        <div className="px-5 pb-6 pt-4 sm:px-8.5 sm:pb-8">
          <p>
            {open.size > 0 && "An open question counts as wrong and a guess costs nothing, so guess. "}
            {flags > 0 && `${flags === 1 ? "One is" : `${flags} are`} marked to come back to.`}
          </p>
          <ol className="mt-4 grid grid-cols-[repeat(auto-fill,minmax(2.75rem,1fr))] gap-1.5">
            {exam.questionIds.map((id, i) => {
              const full = !open.has(id);
              const flagged = exam.flags.includes(id);
              return (
                <li key={id}>
                  <button
                    type="button"
                    onClick={() => onShow(i)}
                    aria-current={i === at ? "true" : undefined}
                    aria-label={`Question ${i + 1}, ${full ? "answered" : "open"}${flagged ? ", to come back to" : ""}`}
                    className={`t-label relative h-11 w-full rounded-[5px] border-2 tabular-nums ${
                      full ? "border-ink-1 bg-ink-1 text-paper" : "border-line-2 hover:border-ink-1"
                    } ${i === at ? "outline-2 outline-offset-2 outline-ink-1" : ""}`}
                  >
                    {i + 1}
                    {flagged && (
                      <span aria-hidden="true" className="absolute inset-x-1.5 bottom-1 h-1 rounded-full bg-[var(--flag-line)]" />
                    )}
                  </button>
                </li>
              );
            })}
          </ol>
          <div className="mt-6 flex flex-wrap items-center gap-2">
            <button ref={keep} type="button" onClick={onClose} className={`btn ${open.size > 0 ? "btn-primary" : "btn-secondary"}`}>
              Keep going
            </button>
            <button type="button" onClick={onHandIn} className={`btn ${open.size > 0 ? "btn-secondary" : "btn-primary"}`}>
              Hand it in
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
