"use client";

import { useEffect, useRef, useState } from "react";

import { Card } from "./kit";

// Play a voice note: the waveform fills as it plays, bars near the playhead
// bounce, the speed pill cycles 1×/1.5×/2×, tapping the waveform seeks, and
// "Transcript" types the message out.

const LENGTH = 14; // seconds
const BARS = Array.from({ length: 34 }, (_, i) => {
  const v = Math.abs(Math.sin(i * 1.7) * 0.6 + Math.sin(i * 0.45) * 0.4);
  return Math.round((0.22 + v * 0.78) * 100); // whole percents, so server and client agree
});
const TRANSCRIPT = "Just landed in Kigali. I’ll send the deck tonight, and can we move Friday’s review to 3pm?";
const SPEEDS = [1, 1.5, 2];

const clock = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;

export function VoiceNoteCard() {
  const [playing, setPlaying] = useState(false);
  const [pos, setPos] = useState(0); // seconds
  const [speed, setSpeed] = useState(0);
  const [typed, setTyped] = useState<number | null>(null);
  const posRef = useRef(0);

  useEffect(() => {
    if (!playing) return;
    let raf = 0;
    let last = performance.now();
    const tick = (now: number) => {
      posRef.current = Math.min(LENGTH, posRef.current + ((now - last) / 1000) * SPEEDS[speed]);
      last = now;
      setPos(posRef.current);
      if (posRef.current >= LENGTH) {
        setPlaying(false);
        posRef.current = 0;
        setPos(0);
        return;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [playing, speed]);

  useEffect(() => {
    if (typed === null || typed >= TRANSCRIPT.length) return;
    const id = window.setTimeout(() => setTyped(typed + 2), 22);
    return () => clearTimeout(id);
  }, [typed]);

  function seek(e: React.MouseEvent<HTMLDivElement>) {
    const r = e.currentTarget.getBoundingClientRect();
    posRef.current = Math.min(LENGTH - 0.1, Math.max(0, ((e.clientX - r.left) / r.width) * LENGTH));
    setPos(posRef.current);
  }

  const head = pos / LENGTH;

  return (
    <Card dark background="linear-gradient(160deg,#0f4c4a 0%,#0a2f33 100%)">
      <div className="flex items-center gap-2.5">
        <span className="grid size-8 place-items-center rounded-full bg-gradient-to-br from-fuchsia-400 to-orange-300 text-[12px] font-semibold text-[#141417]">
          T
        </span>
        <div className="min-w-0 flex-1 leading-tight">
          <p className="text-[13px] font-semibold">Tolu</p>
          <p className="text-[11px] text-white/45">Voice note · 09:41</p>
        </div>
        <button
          type="button"
          onClick={() => setSpeed((speed + 1) % SPEEDS.length)}
          className="tabular rounded-full bg-white/10 px-2 py-0.5 text-[11px] font-semibold text-white/80 transition-colors hover:bg-white/20"
          aria-label={`Playback speed ${SPEEDS[speed]}×`}
        >
          {SPEEDS[speed]}×
        </button>
      </div>

      <div className="mt-4 flex items-center gap-3 rounded-2xl bg-white/[0.06] p-3">
        <button
          type="button"
          onClick={() => setPlaying(!playing)}
          aria-label={playing ? "Pause" : "Play"}
          className="grid size-10 shrink-0 place-items-center rounded-full bg-white text-[#141417] transition-transform active:scale-95"
        >
          {playing ? (
            <svg viewBox="0 0 16 16" className="size-4" fill="currentColor" aria-hidden>
              <rect x="4" y="3" width="3" height="10" rx="1" />
              <rect x="9" y="3" width="3" height="10" rx="1" />
            </svg>
          ) : (
            <svg viewBox="0 0 16 16" className="ml-0.5 size-4" fill="currentColor" aria-hidden>
              <path d="M5 3.2v9.6a.6.6 0 0 0 .9.5l7.6-4.8a.6.6 0 0 0 0-1L5.9 2.7a.6.6 0 0 0-.9.5z" />
            </svg>
          )}
        </button>
        <div className="min-w-0 flex-1">
          <div
            className="flex h-9 cursor-pointer items-center gap-[2px]"
            onClick={seek}
            aria-hidden
          >
            {BARS.map((h, i) => {
              const at = i / BARS.length;
              const played = at < head;
              const near = playing && Math.abs(at - head) < 0.06;
              return (
                <span
                  key={i}
                  className={`flex-1 rounded-full transition-colors duration-150 ${played ? "bg-white" : "bg-white/25"} ${
                    near ? "pg-bounce" : ""
                  }`}
                  style={{ height: `${h}%`, animationDelay: `${(i % 4) * 70}ms` }}
                />
              );
            })}
          </div>
          <p className="tabular mt-1 text-[10px] text-white/45">
            {clock(pos)} / {clock(LENGTH)}
          </p>
        </div>
      </div>

      <button
        type="button"
        onClick={() => setTyped(typed === null ? 0 : null)}
        className="mt-3 text-[12px] font-medium text-white/60 transition-colors hover:text-white"
        aria-expanded={typed !== null}
      >
        {typed === null ? "Show transcript" : "Hide transcript"}
      </button>
      <div
        className="grid transition-[grid-template-rows] duration-500 ease-glide"
        style={{ gridTemplateRows: typed === null ? "0fr" : "1fr" }}
      >
        <p className="overflow-hidden text-[13px] leading-5 text-white/80">
          <span className="block pt-2">
            {TRANSCRIPT.slice(0, typed ?? 0)}
            {typed !== null && typed < TRANSCRIPT.length ? (
              <span className="ml-px inline-block h-3.5 w-px translate-y-0.5 bg-white/70" />
            ) : null}
          </span>
        </p>
      </div>
    </Card>
  );
}
