import { useEffect, useRef } from "react";
import { useModalDialog } from "./useModalDialog";

// The list behind "?". CommandPalette opens it, so only one of the two is ever open.

interface ShortcutsHelpProps {
  open: boolean;
  onClose: () => void;
}

// Has to match the script in the layout, the search, and the run player.
const SHORTCUTS: { keys: string; action: string }[] = [
  { keys: "1 to 5", action: "Pick an answer, or a pile" },
  { keys: "Enter", action: "Flip the card, check, go on" },
  { keys: "Left arrow", action: "Back to the card before" },
  { keys: "Ctrl K", action: "Search" },
  { keys: "?", action: "This list" },
  { keys: "Esc", action: "Close" },
];

export default function ShortcutsHelp({ open, onClose }: ShortcutsHelpProps) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  useModalDialog({ open, dialogRef, initialFocusRef: closeRef });

  useEffect(() => {
    if (!open) return;
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
      }
    }
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-start justify-center bg-scrim p-4 pt-[14vh]"
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="shortcuts-help-title"
        onClick={(e) => e.stopPropagation()}
        className="card deal w-full max-w-md"
      >
        <h2 id="shortcuts-help-title" className="card-title">
          Keys
        </h2>
        <dl className="grid grid-cols-[auto_1fr] gap-x-6 gap-y-3 px-5 pb-2 pt-5 sm:px-8">
          {SHORTCUTS.map((s) => (
            <div key={s.keys} className="contents">
              <dt className="t-label whitespace-nowrap">{s.keys}</dt>
              <dd className="text-ink-2">{s.action}</dd>
            </div>
          ))}
        </dl>
        <div className="px-5 pb-5 pt-3 sm:px-8 sm:pb-7">
          <button ref={closeRef} type="button" onClick={onClose} className="btn btn-primary">
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
