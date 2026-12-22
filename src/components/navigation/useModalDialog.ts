import { useCallback, useEffect, useRef } from "react";

// What every dialog here needs: the page behind it does not scroll, Tab stays inside, Escape
// closes it from anywhere, and focus goes back where it was.

interface ModalDialogOptions {
  open: boolean;
  onClose?: () => void;
  dialogRef: React.RefObject<HTMLElement | null>;
  // Without one, focus goes to the first thing in the dialog that can take it.
  initialFocusRef?: React.RefObject<HTMLElement | null>;
}

const FOCUSABLE_SELECTOR = [
  "a[href]",
  "button:not([disabled])",
  "input:not([disabled])",
  "select:not([disabled])",
  "textarea:not([disabled])",
  '[tabindex]:not([tabindex="-1"])',
].join(",");

export function useModalDialog({
  open,
  onClose,
  dialogRef,
  initialFocusRef,
}: ModalDialogOptions): void {
  const openerRef = useRef<HTMLElement | null>(null);

  // Looked up on every Tab, because search results come and go.
  const focusables = useCallback((): HTMLElement[] => {
    const root = dialogRef.current;
    if (!root) return [];
    return Array.from(
      root.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR),
    ).filter((el) => el.offsetParent !== null || el === document.activeElement);
  }, [dialogRef]);

  useEffect(() => {
    if (!open) return;

    openerRef.current =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null;

    const body = document.body;
    const priorOverflow = body.style.overflow;
    body.style.overflow = "hidden";

    const toFocus = initialFocusRef?.current ?? focusables()[0] ?? null;
    toFocus?.focus();

    return () => {
      body.style.overflow = priorOverflow;
      const opener = openerRef.current;
      if (opener && document.contains(opener)) {
        opener.focus();
      }
      openerRef.current = null;
    };
  }, [open, initialFocusRef, focusables]);

  useEffect(() => {
    if (!open) return;

    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape" && onClose) {
        e.preventDefault();
        onClose();
        return;
      }
      if (e.key !== "Tab") return;
      const items = focusables();
      if (items.length === 0) {
        // Nothing to move to yet. Stay, or Tab would leave for the page behind.
        e.preventDefault();
        return;
      }
      const first = items[0];
      const last = items[items.length - 1];
      const active = document.activeElement;
      if (e.shiftKey) {
        if (active === first || !dialogRef.current?.contains(active)) {
          e.preventDefault();
          last.focus();
        }
      } else {
        if (active === last || !dialogRef.current?.contains(active)) {
          e.preventDefault();
          first.focus();
        }
      }
    }

    document.addEventListener("keydown", onKeyDown, true);
    return () => document.removeEventListener("keydown", onKeyDown, true);
  }, [open, onClose, focusables, dialogRef]);
}
