"use client";

import { useState } from "react";

import { Card, Check, useTimers } from "./kit";

// Pick a face: it grows, and a note box opens with a question that fits the
// mood. "Send" folds the card away as a paper plane flies off, then thanks.

const FACES = [
  { label: "Awful", mouth: "M7 15.5c1.4-1.8 4.6-1.8 6 0" },
  { label: "Meh", mouth: "M7 14.5c1.6-.9 4.4-.9 6 0" },
  { label: "Okay", mouth: "M7 14h6" },
  { label: "Good", mouth: "M7 13.5c1.6 1.1 4.4 1.1 6 0" },
  { label: "Loved it", mouth: "M6.5 12.8c1.6 2.6 5.4 2.6 7 0z" },
];
const TINTS = ["#ef4444", "#f97316", "#eab308", "#22c55e", "#10b981"];

type Phase = "pick" | "flying" | "thanks";

export function FeedbackCard() {
  const [mood, setMood] = useState<number | null>(null);
  const [note, setNote] = useState("");
  const [phase, setPhase] = useState<Phase>("pick");
  const timers = useTimers();

  function send() {
    setPhase("flying");
    timers.after(900, () => setPhase("thanks"));
  }
  function again() {
    setMood(null);
    setNote("");
    setPhase("pick");
  }

  return (
    <Card accent="#db2777">
      {phase === "thanks" ? (
        <div className="anim-pop flex min-h-[214px] flex-col items-center justify-center text-center">
          <span className="grid size-12 place-items-center rounded-full bg-emerald-500 text-white">
            <Check className="size-6" />
          </span>
          <p className="mt-3 text-[17px] font-semibold">Thanks, noted</p>
          <p className="mt-1 max-w-[220px] text-[12px] text-muted">Every note gets read, even the grumpy ones.</p>
          <button type="button" onClick={again} className="mt-4 text-[12px] font-medium text-muted hover:text-ink">
            Send another
          </button>
        </div>
      ) : (
        <div
          className="transition-[opacity,transform,filter] duration-500 ease-glide"
          style={phase === "flying" ? { opacity: 0, transform: "scale(0.92) translateY(6px)", filter: "blur(2px)" } : undefined}
        >
          <p className="text-[17px] font-semibold leading-tight">How was this page?</p>
          <p className="mt-1 text-[12px] text-muted">{mood === null ? "Pick a face, it takes a second." : FACES[mood].label}</p>

          <div className="mt-4 flex justify-between" role="radiogroup" aria-label="Rating">
            {FACES.map((f, i) => {
              const on = mood === i;
              return (
                <button
                  key={f.label}
                  type="button"
                  role="radio"
                  aria-checked={on}
                  aria-label={f.label}
                  onClick={() => setMood(i)}
                  className={`grid size-11 place-items-center rounded-full transition-[transform,background-color,color] duration-300 ease-spring hover-fine:scale-110 ${
                    on ? "scale-[1.18]" : mood === null ? "" : "opacity-45"
                  }`}
                  style={{ background: on ? TINTS[i] : "var(--ground)", color: on ? "#fff" : "var(--muted)" }}
                >
                  <svg viewBox="2 2 16 16" className="size-8" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" aria-hidden>
                    <circle cx="7.3" cy="8.5" r=".9" fill="currentColor" stroke="none" />
                    <circle cx="12.7" cy="8.5" r=".9" fill="currentColor" stroke="none" />
                    <path d={f.mouth} fill={i === 4 ? "currentColor" : "none"} />
                  </svg>
                </button>
              );
            })}
          </div>

          <div
            className="grid transition-[grid-template-rows] duration-500 ease-glide"
            style={{ gridTemplateRows: mood === null ? "0fr" : "1fr" }}
          >
            <div className="overflow-hidden">
              <textarea
                value={note}
                onChange={(e) => setNote(e.target.value)}
                rows={2}
                tabIndex={mood === null ? -1 : 0}
                placeholder={mood !== null && mood < 3 ? "What would have made it better?" : "What did you like most?"}
                aria-label="Your note"
                className="mt-4 w-full resize-none rounded-xl bg-ground px-3 py-2.5 text-[13px] outline-none ring-(--accent)/40 placeholder:text-faint focus:ring-2"
              />
              <button
                type="button"
                onClick={send}
                tabIndex={mood === null ? -1 : 0}
                className="mt-2 flex h-10 w-full items-center justify-center gap-2 rounded-full bg-(--accent) text-[13px] font-semibold text-white transition-transform active:scale-[0.98]"
              >
                Send
                <Plane className="size-4" />
              </button>
            </div>
          </div>
        </div>
      )}

      {phase === "flying" ? <Plane className="pg-plane pointer-events-none absolute bottom-8 left-1/2 size-7 text-ink" /> : null}
    </Card>
  );
}

function Plane({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 20 20" className={className} fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" aria-hidden>
      <path d="M17.5 2.5 2.5 9l5.5 2.2L10.2 17z" />
      <path d="M17.5 2.5 8 11.2" />
    </svg>
  );
}
