"use client";

import { useRef, useState } from "react";

import { Card, Check, useTween } from "./kit";

// Drag the knob to the end of the track (or press it) to log a dose: the track
// fills green, the pill count rolls down and today's dot is ticked.

const DAYS = ["M", "T", "W", "T", "F", "S", "S"];
const TODAY = 3;

export function DoseCard() {
  const [taken, setTaken] = useState(false);
  const [drag, setDrag] = useState<number | null>(null); // 0..1 while dragging
  const track = useRef<HTMLDivElement>(null);
  const start = useRef({ x: 0, p: 0 });
  const left = useTween(taken ? 23 : 24, 500);

  const KNOB = 44;
  const progress = taken ? 1 : (drag ?? 0);

  function onDown(e: React.PointerEvent<HTMLButtonElement>) {
    if (taken) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    start.current = { x: e.clientX, p: 0 };
    setDrag(0);
  }
  function onMove(e: React.PointerEvent<HTMLButtonElement>) {
    if (drag === null || !track.current) return;
    const room = track.current.clientWidth - KNOB - 8;
    setDrag(Math.min(1, Math.max(0, (e.clientX - start.current.x) / room)));
  }
  function onUp() {
    if (drag === null) return;
    if (drag > 0.85) setTaken(true);
    setDrag(null);
  }

  return (
    <Card accent="#059669">
      <div className="flex items-center gap-3">
        <span className="grid size-10 place-items-center rounded-2xl bg-amber-400/20" aria-hidden>
          <svg viewBox="0 0 20 20" className="size-6">
            <g transform="rotate(-40 10 10)">
              <rect x="3" y="7" width="14" height="6" rx="3" fill="#fde68a" />
              <path d="M10 7h4a3 3 0 0 1 0 6h-4z" fill="#f59e0b" />
            </g>
          </svg>
        </span>
        <div className="min-w-0 flex-1">
          <p className="text-[15px] font-semibold leading-tight">Vitamin D3</p>
          <p className="text-[12px] text-muted">1 capsule · 08:00 · with food</p>
        </div>
        <p className="text-right">
          <span className="tabular block text-[17px] font-semibold leading-none">{Math.round(left)}</span>
          <span className="text-[10px] text-muted">left</span>
        </p>
      </div>

      <div className="mt-5 flex justify-between">
        {DAYS.map((d, i) => {
          const done = i < TODAY || (i === TODAY && taken);
          return (
            <div key={i} className="flex flex-col items-center gap-1.5">
              <span
                className={`grid size-7 place-items-center rounded-full transition-[background-color,transform] duration-500 ease-spring ${
                  done
                    ? "bg-emerald-500 text-white"
                    : i === TODAY
                      ? "bg-ground ring-2 ring-emerald-500/40"
                      : "bg-ground"
                } ${i === TODAY && taken ? "scale-110" : ""}`}
              >
                {done ? <Check className="size-3.5" /> : null}
              </span>
              <span className={`text-[10px] ${i === TODAY ? "font-semibold text-ink" : "text-faint"}`}>{d}</span>
            </div>
          );
        })}
      </div>

      <div
        ref={track}
        className={`relative mt-5 h-[52px] overflow-hidden rounded-full p-1 transition-colors duration-500 ${
          taken ? "bg-emerald-500" : "bg-ground"
        }`}
      >
        <div
          className="absolute inset-y-0 left-0 rounded-full bg-emerald-500/25"
          style={{ width: `calc(${KNOB + 8}px + (100% - ${KNOB + 8}px) * ${progress})` }}
        />
        <span
          className={`absolute inset-0 grid place-items-center text-[13px] font-medium transition-opacity ${
            taken ? "text-white" : "text-muted"
          }`}
          style={{ opacity: taken ? 1 : 1 - progress * 1.4 }}
        >
          {taken ? "Taken at 08:02" : "Slide to take"}
        </span>
        <button
          type="button"
          aria-label={taken ? "Dose taken" : "Slide to log today's dose"}
          onPointerDown={onDown}
          onPointerMove={onMove}
          onPointerUp={onUp}
          onPointerCancel={() => setDrag(null)}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              setTaken(true);
            }
          }}
          className={`relative grid touch-none place-items-center rounded-full bg-white text-emerald-600 shadow-[0_2px_8px_rgb(0_0_0/0.18)] ${
            drag === null ? "transition-[left] duration-500 ease-spring" : ""
          } ${taken ? "cursor-default" : "cursor-grab active:cursor-grabbing"}`}
          style={{
            width: KNOB,
            height: KNOB,
            left: `calc((100% - ${KNOB}px) * ${progress})`,
          }}
        >
          {taken ? (
            <Check className="size-5" />
          ) : (
            <svg viewBox="0 0 16 16" className="size-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
              <path d="M6 3.5 10.5 8 6 12.5" />
            </svg>
          )}
        </button>
      </div>
      <div className="mt-2 flex h-5 items-center justify-center">
        <button
          type="button"
          onClick={() => setTaken(false)}
          className={`text-[12px] text-muted underline-offset-2 hover:text-ink hover:underline ${taken ? "" : "invisible"}`}
        >
          Undo
        </button>
      </div>
    </Card>
  );
}
