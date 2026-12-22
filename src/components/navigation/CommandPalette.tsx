import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import type { CommandItem } from "@/lib/navigation";
import { filterCommands } from "@/lib/navigation";
import { useModalDialog } from "./useModalDialog";
import ShortcutsHelp from "./ShortcutsHelp";

// The search (Ctrl+K or Cmd+K) and the list of keyboard shortcuts (?), in one island because
// both answer to keys pressed anywhere on the site.
//
// Focus stays in the text field. The arrows move a highlight through the results, which
// screen readers follow through aria-activedescendant.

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

// Sent by the inline script in the layout.
const OPEN_PALETTE_EVENT = "ccp:open-palette";
const OPEN_HELP_EVENT = "ccp:open-help";

// Long enough that the number of results is not read out after every letter.
const DEBOUNCE_MS = 180;

const GROUP_LABEL: Record<CommandItem["group"], string> = {
  navigate: "Pages",
  run: "Runs",
  lesson: "Lessons",
  service: "Services",
};
const GROUP_ORDER: CommandItem["group"][] = ["navigate", "run", "lesson", "service"];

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
  // The highlighted row, counted through all the groups.
  const [activeIndex, setActiveIndex] = useState(0);

  const dialogRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLUListElement>(null);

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

  useEffect(() => {
    const id = window.setTimeout(() => setDeferredQuery(query), DEBOUNCE_MS);
    return () => window.clearTimeout(id);
  }, [query]);

  const results = useMemo(
    () => filterCommands(deferredQuery, items),
    [deferredQuery, items],
  );

  useEffect(() => {
    setActiveIndex(0);
  }, [results]);

  // Each row keeps its number in the whole list, which is what the highlight and Enter go
  // by.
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

  const closePalette = useCallback(() => {
    setOpen(false);
    setQuery("");
    setDeferredQuery("");
    setActiveIndex(0);
  }, []);

  // Closed first, so that the page can scroll if the reader comes back to it.
  const activate = useCallback(
    (item: CommandItem | undefined) => {
      if (!item) return;
      closePalette();
      window.location.assign(item.href);
    },
    [closePalette],
  );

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

    // A key pressed before this had loaded is waiting in a global.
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

  // Focus never leaves the text field, so nothing else scrolls the list.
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
