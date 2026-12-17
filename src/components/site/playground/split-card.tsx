"use client";

import { useState } from "react";

import { Card, Check, naira, useTimers, useTween } from "./kit";

// Tap friends in or out of the bill: everyone's share rolls to the new
// amount. "Send requests" ticks each friend off in turn.

const TOTAL = 48000;
const PEOPLE = [
  { name: "You", hue: "from-sky-400 to-indigo-400" },
  { name: "Amara", hue: "from-rose-400 to-orange-300" },
  { name: "Kofi", hue: "from-emerald-400 to-teal-300" },
  { name: "Zainab", hue: "from-violet-400 to-fuchsia-300" },
  { name: "Ife", hue: "from-amber-300 to-yellow-200" },
];

export function SplitCard() {
  const [inBill, setInBill] = useState([true, true, true, false, true]);
  const [sent, setSent] = useState(0); // how many requests have gone out
  const [sending, setSending] = useState(false);
  const timers = useTimers();

  const count = inBill.filter(Boolean).length;
  const share = useTween(TOTAL / count, 550);
  const others = PEOPLE.map((_, i) => i).filter((i) => i > 0 && inBill[i]);
  const done = sent > 0 && sent === others.length && !sending;

  function toggle(i: number) {
    if (i === 0 || sending || done) return;
    setInBill(inBill.map((v, j) => (j === i ? !v : v)));
  }

  function send() {
    if (done) {
      setSent(0);
      return;
    }
    if (!others.length) return;
    setSending(true);
    others.forEach((_, k) => timers.after(280 * (k + 1), () => setSent(k + 1)));
    timers.after(280 * others.length + 200, () => setSending(false));
  }

  return (
    <Card accent="#e11d48">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-[11px] text-muted">Suya night · Sat</p>
          <p className="tabular mt-1 text-[17px] font-semibold leading-tight">{naira(TOTAL)}</p>
        </div>
        <span className="rounded-full bg-ground px-2 py-0.5 text-[11px] text-muted">Split evenly</span>
      </div>

      <div className="mt-5 flex justify-between">
        {PEOPLE.map((p, i) => {
          const on = inBill[i];
          const k = others.indexOf(i);
          const ticked = k >= 0 && k < sent;
          return (
            <button
              key={p.name}
              type="button"
              onClick={() => toggle(i)}
              aria-pressed={on}
              aria-label={i === 0 ? "You (always included)" : `${on ? "Remove" : "Add"} ${p.name}`}
              className="group flex w-12 flex-col items-center gap-1.5"
            >
              <span
                className={`relative grid size-11 place-items-center rounded-full bg-gradient-to-br ${p.hue} text-[14px] font-semibold text-[#18181b] transition-[opacity,transform,filter] duration-300 ease-spring ${
                  on ? "" : "scale-90 opacity-35 grayscale"
                } ${i > 0 && !done && !sending ? "group-hover:-translate-y-0.5" : ""}`}
              >
                {p.name[0]}
                <span
                  className={`absolute -bottom-0.5 -right-0.5 grid size-4.5 place-items-center rounded-full bg-emerald-500 text-white ring-2 ring-surface transition-transform duration-300 ease-spring ${
                    ticked ? "scale-100" : "scale-0"
                  }`}
                >
                  <Check className="size-2.5" />
                </span>
              </span>
              <span className={`text-[10px] ${on ? "text-ink" : "text-faint"}`}>{p.name}</span>
            </button>
          );
        })}
      </div>

      <div className="mt-5 rounded-2xl bg-(--accent)/8 px-4 py-3">
        <p className="text-[11px] text-muted">Each pays</p>
        <p className="tabular text-[28px] font-semibold leading-tight tracking-tight">{naira(share)}</p>
        <p className="text-[11px] text-muted">
          {count} {count === 1 ? "person" : "people"} · tap a friend to add or remove them
        </p>
      </div>

      <button
        type="button"
        onClick={send}
        disabled={sending || (!done && !others.length)}
        className={`mt-4 flex h-10 w-full items-center justify-center gap-2 rounded-full text-[13px] font-semibold transition-colors duration-300 active:scale-[0.98] disabled:opacity-60 ${
          done ? "bg-emerald-500 text-white" : "bg-(--accent) text-white"
        }`}
      >
        {done ? (
          <>
            <Check className="size-4" /> {sent} {sent === 1 ? "request" : "requests"} sent
          </>
        ) : sending ? (
          "Sending…"
        ) : (
          `Send ${others.length} ${others.length === 1 ? "request" : "requests"}`
        )}
      </button>
    </Card>
  );
}
