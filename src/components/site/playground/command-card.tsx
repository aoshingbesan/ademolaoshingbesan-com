"use client";

import { useState } from "react";

import { Card, useTimers } from "./kit";

// A command menu: type to filter (matches are highlighted), move with the
// arrow keys or the mouse, press Enter to run. Running a command only shows
// a confirmation here; nothing leaves the card.

const COMMANDS = [
  { label: "Open case studies", group: "Go to", keys: ["G", "W"], icon: "M4 5h12M4 10h12M4 15h7" },
  { label: "Open the résumé", group: "Go to", keys: ["G", "R"], icon: "M6 3h6l3 3v11H6zM12 3v3h3" },
  { label: "Switch theme", group: "Actions", keys: ["⌘", "J"], icon: "M15 11.5A6 6 0 0 1 8.5 5a6 6 0 1 0 6.5 6.5z" },
  { label: "Copy page link", group: "Actions", keys: ["⌘", "L"], icon: "M8.5 11.5l3-3M7 9.5 5.5 11a2.5 2.5 0 0 0 3.5 3.5L10.5 13M13 10.5 14.5 9A2.5 2.5 0 0 0 11 5.5L9.5 7" },
  { label: "Email Ademola", group: "Contact", keys: ["E"], icon: "M3.5 5.5h13v9h-13zM3.5 6l6.5 5 6.5-5" },
  { label: "Book a call", group: "Contact", keys: ["C"], icon: "M5 4h10v12H5zM5 8h10M8 3v2M12 3v2" },
];

function Highlight({ text, q }: { text: string; q: string }) {
  const i = q ? text.toLowerCase().indexOf(q.toLowerCase()) : -1;
  if (i < 0) return <>{text}</>;
  return (
    <>
      {text.slice(0, i)}
      <mark className="rounded-[3px] bg-amber-300/60 text-inherit">{text.slice(i, i + q.length)}</mark>
      {text.slice(i + q.length)}
    </>
  );
}

export function CommandCard() {
  const [q, setQ] = useState("");
  const [active, setActive] = useState(0);
  const [ran, setRan] = useState<string | null>(null);
  const timers = useTimers();

  const list = COMMANDS.filter((c) => c.label.toLowerCase().includes(q.trim().toLowerCase()));
  const sel = Math.min(active, Math.max(0, list.length - 1));

  function run(label: string) {
    timers.clear();
    setRan(label);
    timers.after(1600, () => setRan(null));
  }

  return (
    <Card accent="#7c3aed" className="p-0!">
      <div className="flex items-center gap-2.5 border-b border-line px-4 py-3">
        <svg viewBox="0 0 20 20" className="size-4 shrink-0 text-muted" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden>
          <circle cx="9" cy="9" r="5.5" />
          <path d="m13 13 3.5 3.5" />
        </svg>
        <input
          value={q}
          onChange={(e) => {
            setQ(e.target.value);
            setActive(0);
          }}
          onKeyDown={(e) => {
            if (e.key === "ArrowDown") {
              e.preventDefault();
              setActive((sel + 1) % Math.max(1, list.length));
            } else if (e.key === "ArrowUp") {
              e.preventDefault();
              setActive((sel - 1 + list.length) % Math.max(1, list.length));
            } else if (e.key === "Enter" && list[sel]) {
              e.preventDefault();
              run(list[sel].label);
            }
          }}
          placeholder="Type a command…"
          aria-label="Search commands"
          role="combobox"
          aria-expanded
          aria-controls="pg-cmd-list"
          aria-activedescendant={list[sel] ? `pg-cmd-${sel}` : undefined}
          className="min-w-0 flex-1 bg-transparent text-[14px] outline-none placeholder:text-faint"
        />
        <kbd className="rounded-md bg-ground px-1.5 py-0.5 font-mono text-[10px] text-muted">⌘K</kbd>
      </div>

      <ul id="pg-cmd-list" role="listbox" className="relative h-[232px] overflow-hidden p-1.5">
        {list.length ? (
          <span
            className="absolute inset-x-1.5 top-1.5 h-9 rounded-xl bg-(--accent)/10 transition-transform duration-200 ease-glide"
            style={{ transform: `translateY(${sel * 38}px)` }}
            aria-hidden
          />
        ) : null}
        {list.map((c, i) => (
          <li
            key={c.label}
            id={`pg-cmd-${i}`}
            role="option"
            aria-selected={i === sel}
            onMouseEnter={() => setActive(i)}
            onClick={() => run(c.label)}
            className="relative mb-0.5 flex h-9 cursor-pointer items-center gap-2.5 rounded-xl px-2.5 text-[13px]"
          >
            <svg viewBox="0 0 20 20" className={`size-4 shrink-0 ${i === sel ? "text-(--accent)" : "text-muted"}`} fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
              <path d={c.icon} />
            </svg>
            <span className="min-w-0 flex-1 truncate">
              <Highlight text={c.label} q={q.trim()} />
            </span>
            <span className="flex gap-1">
              {c.keys.map((k) => (
                <kbd key={k} className="grid h-5 min-w-5 place-items-center rounded-md bg-surface px-1 font-mono text-[10px] text-muted ring-1 ring-line">
                  {k}
                </kbd>
              ))}
            </span>
          </li>
        ))}
        {!list.length ? (
          <li className="grid h-full place-items-center text-center text-[13px] text-muted">
            No commands match “{q.trim()}”
          </li>
        ) : null}
      </ul>

      <div className="flex items-center justify-between border-t border-line px-4 py-2.5 text-[11px] text-muted">
        <span className="flex items-center gap-1.5">
          <kbd className="font-mono">↑↓</kbd> move <kbd className="ml-1.5 font-mono">↵</kbd> run
        </span>
        <span>{list.length} results</span>
      </div>

      <div
        className={`pointer-events-none absolute inset-x-4 bottom-12 flex items-center justify-center gap-2 rounded-full bg-[#17171c] py-2 text-[12px] font-medium text-white shadow-lg transition-[opacity,transform] duration-300 ease-spring ${
          ran ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0"
        }`}
        aria-live="polite"
      >
        {ran ? `Ran “${ran}”` : ""}
      </div>
    </Card>
  );
}
