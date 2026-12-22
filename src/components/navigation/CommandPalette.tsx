import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import type { CommandItem } from "@/lib/navigation";
import { filterCommands } from "@/lib/navigation";
import { useModalDialog } from "./useModalDialog";
import ShortcutsHelp from "./ShortcutsHelp";

// The keyboard command palette: a single hand-rolled modal dialog (no
// command-palette dependency) mounted once by the layout and opened from
// anywhere with Cmd/Ctrl+K. It searches one combined list of pages, runs, lessons,
// and services through the ONE shared substring matcher
// (filterCommands) and navigates to a chosen entry's authored href. The same
// island also owns the "?" shortcuts overlay, so both global shortcuts are
// wired in one place.
//
// Accessibility is the bar here: role="dialog" aria-modal with an accessible
// name, focus moves into the search input on open and is trapped, Escape / a
// backdrop click / navigating all close and return focus to the opener, and
// background scroll is locked and restored exactly (the shared useModalDialog
// hook owns the trap + scroll lock + focus return). The results are a
// combobox-controlled listbox: arrow keys move a VISIBLE highlight via
// aria-activedescendant while the input keeps DOM focus, the active index is
// clamped (no wrap), Enter activates, and a polite live region announces the
// result count.

// The search index is a file of its own, fetched when the search opens for the
// first time, so no page carries it.
let index: Promise<CommandItem[]> | null = null;
function loadIndex(): Promise<CommandItem[]> {
  index ??= fetch("/search.json")
    .then((r) => {
      if (!r.ok) throw new Error(`search.json: ${r.status}`);
      return r.json() as Promise<CommandItem[]>;
    })
    .catch((error) => {
      index = null;
      throw error;
    });
  return index;
}

// The CustomEvents the layout's inline script dispatches. Named constants so the
// island and the layout cannot drift on the string.
const OPEN_PALETTE_EVENT = "ccp:open-palette";
const OPEN_HELP_EVENT = "ccp:open-help";

// Debounce the query before it drives the filter and the live-region count, so
// typing stays smooth and the announcement is not chatty (the catalog idiom).
// The input value updates immediately; only the derived results and the count
// lag by this interval.
const DEBOUNCE_MS = 180;

// The human label for each group, shown as a section heading and used to order
// the combined list, so the roving highlight moves through it in a predictable
// order.
const GROUP_LABEL: Record<CommandItem["group"], string> = {
  navigate: "Pages",
  run: "Runs",
  lesson: "Lessons",
  service: "Services",
};
const GROUP_ORDER: CommandItem["group"][] = ["navigate", "run", "lesson", "service"];

// The display text for one result row, rendered as JSX text only (never
// innerHTML).
function primaryText(item: CommandItem): string {
  switch (item.group) {
    case "navigate":
      return item.label;
    case "run":
    case "lesson":
      return item.title;
    case "service":
      return item.name;
  }
}

// A stable id for an item, used for the React key and the option's DOM id so
// aria-activedescendant can point at it. Discriminate on `group` because the
// union members carry different identity fields (a lesson is keyed by slug, a
// nav target and a service by id).
function itemKey(item: CommandItem): string {
  switch (item.group) {
    case "navigate":
      return `navigate:${item.id}`;
    case "run":
    case "lesson":
      return `${item.group}:${item.slug}`;
    case "service":
      return `service:${item.id}`;
  }
}

export default function CommandPalette() {
  const [items, setItems] = useState<CommandItem[]>([]);
  const [state, setState] = useState<"loading" | "ready" | "failed">("loading");
  const [open, setOpen] = useState(false);
  const [helpOpen, setHelpOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [deferredQuery, setDeferredQuery] = useState("");
  // The roving highlight: an index into the flat filtered list. Movement clamps
  // at the ends (no wrap), mirroring the flashcard navigation choice.
  const [activeIndex, setActiveIndex] = useState(0);

  const dialogRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLUListElement>(null);

  // Share the trap, the scroll lock (snapshot + restore), and the focus return
  // with the help overlay; focus lands in the search input when the palette
  // opens.
  useModalDialog({ open, dialogRef, initialFocusRef: inputRef });

  useEffect(() => {
    if (!open || state === "ready") return;
    setState("loading");
    loadIndex().then(
      (loaded) => {
        setItems(loaded);
        setState("ready");
      },
      () => setState("failed"),
    );
    // Only opening the search should start or retry a load.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  // Debounce the query into deferredQuery; the input itself stays immediate.
  useEffect(() => {
    const id = window.setTimeout(() => setDeferredQuery(query), DEBOUNCE_MS);
    return () => window.clearTimeout(id);
  }, [query]);

  // The filtered, flat result list through the ONE shared matcher. Order is
  // preserved (filterCommands is stable), so the activeIndex maps directly.
  const results = useMemo(
    () => filterCommands(deferredQuery, items),
    [deferredQuery, items],
  );

  // Reset the highlight to the top whenever the filtered list changes, so the
  // active option is always a real, visible row.
  useEffect(() => {
    setActiveIndex(0);
  }, [results]);

  // Group the flat results for rendering while remembering each row's flat index
  // (the index the highlight and Enter act on), so the visual grouping never
  // desyncs from the roving order.
  const grouped = useMemo(() => {
    const out: {
      group: CommandItem["group"];
      label: string;
      rows: { item: CommandItem; index: number }[];
    }[] = [];
    for (const group of GROUP_ORDER) {
      const rows = results
        .map((item, index) => ({ item, index }))
        .filter((r) => r.item.group === group);
      if (rows.length > 0) {
        out.push({ group, label: GROUP_LABEL[group], rows });
      }
    }
    return out;
  }, [results]);

  const activeItem = results[activeIndex];
  const activeId = activeItem
    ? `cmdp-option-${itemKey(activeItem)}`
    : undefined;

  // Close the palette: clears the scroll lock + returns focus via the hook
  // teardown, and resets the query so the next open starts clean.
  const closePalette = useCallback(() => {
    setOpen(false);
    setQuery("");
    setDeferredQuery("");
    setActiveIndex(0);
  }, []);

  // Navigate to an item's authored href. Close first (so the scroll lock lifts
  // and focus returns) and then assign — the destination is a build-time,
  // gate-checked href, never a user string.
  const activate = useCallback(
    (item: CommandItem | undefined) => {
      if (!item) return;
      closePalette();
      window.location.assign(item.href);
    },
    [closePalette],
  );

  // Wire the two global CustomEvents. The layout's inline script dispatches
  // these so the shortcuts work before/without hydration; once hydrated the
  // island handles them. A second open request while already open is a no-op
  // (Escape is the canonical close). Opening one dialog closes the other so they
  // stay mutually exclusive.
  useEffect(() => {
    function onOpenPalette() {
      setHelpOpen(false);
      setOpen(true);
    }
    function onOpenHelp() {
      setOpen(false);
      setHelpOpen(true);
    }
    window.addEventListener(OPEN_PALETTE_EVENT, onOpenPalette);
    window.addEventListener(OPEN_HELP_EVENT, onOpenHelp);

    // Replay a keypress that landed before this island hydrated: the inline
    // trigger records its last open intent on a global, which the dispatched
    // event would have missed because no listener was attached yet. Read it once
    // on mount, then clear it so it never reopens on a later remount.
    const pending = (
      window as Window & { __ccpPaletteIntent?: string }
    ).__ccpPaletteIntent;
    if (pending === OPEN_PALETTE_EVENT) {
      onOpenPalette();
    } else if (pending === OPEN_HELP_EVENT) {
      onOpenHelp();
    }
    delete (window as Window & { __ccpPaletteIntent?: string })
      .__ccpPaletteIntent;

    return () => {
      window.removeEventListener(OPEN_PALETTE_EVENT, onOpenPalette);
      window.removeEventListener(OPEN_HELP_EVENT, onOpenHelp);
    };
  }, []);

  // The keyboard map on the search input. Arrows move the highlight (clamped, no
  // wrap) WITHOUT moving DOM focus off the input — the combobox + listbox +
  // aria-activedescendant pattern — Enter activates the active option, and
  // Escape closes. The e.repeat guard mirrors the flashcard idiom so a held key
  // does not stampede the highlight.
  const onInputKeyDown = useCallback(
    (e: React.KeyboardEvent<HTMLInputElement>) => {
      switch (e.key) {
        case "ArrowDown":
          if (e.repeat) {
            e.preventDefault();
            return;
          }
          e.preventDefault();
          setActiveIndex((i) => Math.min(results.length - 1, i + 1));
          break;
        case "ArrowUp":
          if (e.repeat) {
            e.preventDefault();
            return;
          }
          e.preventDefault();
          setActiveIndex((i) => Math.max(0, i - 1));
          break;
        case "Enter":
          e.preventDefault();
          activate(results[activeIndex]);
          break;
        case "Escape":
          e.preventDefault();
          closePalette();
          break;
        default:
          break;
      }
    },
    [results, activeIndex, activate, closePalette],
  );

  // Keep the active option scrolled into view as the highlight moves, since the
  // list (not the input) is the scroll container and DOM focus never leaves the
  // input to do this for us.
  useEffect(() => {
    if (!open || !activeId) return;
    const el = listRef.current?.querySelector<HTMLElement>(`#${CSS.escape(activeId)}`);
    el?.scrollIntoView({ block: "nearest" });
  }, [open, activeId]);

  const count = results.length;
  const countLabel =
    count === 0
      ? "No results"
      : `${count} ${count === 1 ? "result" : "results"}`;

  return (
    <>
      {open && (
        <div
          onClick={closePalette}
          className="fixed inset-0 z-50 flex items-start justify-center bg-scrim p-3 pt-[10vh] sm:p-4 sm:pt-[14vh]"
        >
          <div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-label="Search"
            onClick={(e) => e.stopPropagation()}
            className="card deal flex max-h-[72vh] w-full max-w-[38rem] flex-col overflow-hidden"
          >
            <div className="flex items-center gap-3 border-b-2 border-margin px-5 pb-3 pt-5">
              <label htmlFor="cmdp-search" className="sr-only">
                Search pages, runs, lessons, and services
              </label>
              <input
                ref={inputRef}
                id="cmdp-search"
                type="text"
                role="combobox"
                aria-expanded="true"
                aria-controls="cmdp-listbox"
                aria-activedescendant={activeId}
                autoComplete="off"
                spellCheck={false}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={onInputKeyDown}
                placeholder="What are you looking for?"
                className="t-title w-full bg-transparent placeholder:text-ink-3 focus:outline-none"
              />
              <button
                type="button"
                onClick={closePalette}
                aria-label="Close search"
                className="-mr-2 grid size-10 shrink-0 place-items-center rounded-control hover:bg-ink-1/8"
              >
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true">
                  <path d="m2.5 2.5 11 11M13.5 2.5l-11 11" />
                </svg>
              </button>
            </div>

            <ul
              ref={listRef}
              id="cmdp-listbox"
              role="listbox"
              aria-label="Results"
              className="flex-1 overflow-y-auto px-2 pb-3 pt-1"
            >
              {count === 0 ? (
                <li role="option" aria-selected="false" aria-disabled="true" className="px-3 py-6 text-ink-2">
                  {state === "loading"
                    ? "One moment."
                    : state === "failed"
                      ? "The search did not load. Check your connection, then open it again."
                      : "Nothing by that name. Try the start of a service's name, or a word such as backup."}
                </li>
              ) : (
                grouped.map((section) => (
                  <li key={section.group} role="presentation">
                    <p
                      id={`cmdp-group-${section.group}`}
                      role="presentation"
                      className="t-small px-3 pb-1 pt-3 text-ink-3"
                    >
                      {section.label}
                    </p>
                    <ul role="group" aria-labelledby={`cmdp-group-${section.group}`}>
                      {section.rows.map(({ item, index }) => (
                        <li
                          key={itemKey(item)}
                          id={`cmdp-option-${itemKey(item)}`}
                          role="option"
                          aria-selected={index === activeIndex}
                          onClick={() => activate(item)}
                          onMouseMove={() => setActiveIndex(index)}
                          className="t-label flex min-h-11 cursor-pointer items-center justify-between gap-4 rounded-control px-3 py-2 aria-selected:bg-ink-1 aria-selected:text-ink-inverse"
                        >
                          <span className="truncate">{primaryText(item)}</span>
                          {item.group === "run" && (
                            <span className="t-small shrink-0 opacity-75">Day {item.day}</span>
                          )}
                        </li>
                      ))}
                    </ul>
                  </li>
                ))
              )}
            </ul>
          </div>
        </div>
      )}

      {/* The result count, announced politely (lagged with the deferred query,
          not on every keystroke), without moving focus. Lives outside the
          conditional so the count change is announced even as the dialog
          re-renders; it is empty and silent while the palette is closed. */}
      <p role="status" aria-live="polite" className="sr-only">
        {open ? countLabel : ""}
      </p>

      <ShortcutsHelp open={helpOpen} onClose={() => setHelpOpen(false)} />
    </>
  );
}
