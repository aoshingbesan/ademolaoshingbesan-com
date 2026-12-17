"use client";

import { useState } from "react";
import { Card, Check, useTimers } from "./kit";

// Press Deploy: three stages fill in turn while a log line ticks over, then
// the button turns into a green "Live" state with the time it took.

const STAGES = [
  { label: "Install", ms: 900, log: ["resolving 214 packages…", "linked in 0.8s"] },
  { label: "Build", ms: 1500, log: ["compiling 128 modules…", "optimising images…", "generating 24 pages…"] },
  { label: "Checks", ms: 900, log: ["running 46 tests…", "all checks passed"] },
];

type Phase = "idle" | 0 | 1 | 2 | "live";

export function DeployCard() {
  const [phase, setPhase] = useState<Phase>("idle");
  const [log, setLog] = useState("waiting for a deploy");
  const timers = useTimers();

  function deploy() {
    if (phase !== "idle") return;
    let t = 0;
    STAGES.forEach((s, i) => {
      timers.after(t, () => setPhase(i as Phase));
      s.log.forEach((line, j) => timers.after(t + (j * s.ms) / s.log.length, () => setLog(line)));
      t += s.ms;
    });
    timers.after(t, () => {
      setPhase("live");
      setLog("deployed to production");
    });
  }

  function rollback() {
    timers.clear();
    setPhase("idle");
    setLog("rolled back to 9c01d7e");
  }

  const live = phase === "live";
  const running = typeof phase === "number";

  return (
    <Card dark background="linear-gradient(160deg,#211c5c 0%,#15123a 100%)">
      <div className="flex items-center justify-between text-[11px] text-white/55">
        <span className="flex items-center gap-1.5">
          <span
            className={`size-1.5 rounded-full transition-colors duration-500 ${
              live ? "bg-emerald-400 shadow-[0_0_0_3px_rgb(52_211_153/0.2)]" : running ? "animate-pulse bg-amber-400" : "bg-white/30"
            }`}
          />
          Production
        </span>
        <span className="font-mono">main · 4f2a91c</span>
      </div>

      <p className="mt-4 text-[17px] font-semibold leading-tight">Ship the new pricing page</p>
      <p className="mt-1 text-[12px] text-white/50">“Tighten copy on the plan cards”</p>

      <div className="mt-5 grid grid-cols-3 gap-1.5">
        {STAGES.map((s, i) => {
          const done = live || (running && (phase as number) > i);
          const active = running && phase === i;
          return (
            <div key={s.label}>
              <div className="h-1.5 overflow-hidden rounded-full bg-white/10">
                <div
                  className={`h-full rounded-full ${live ? "bg-emerald-400" : "bg-white"}`}
                  style={{
                    width: done || active ? "100%" : "0%",
                    transition: active ? `width ${s.ms}ms linear` : "width 300ms ease, background-color 400ms",
                  }}
                />
              </div>
              <p
                className={`mt-1.5 text-[11px] transition-colors ${
                  done ? "text-white/80" : active ? "text-white" : "text-white/35"
                }`}
              >
                {s.label}
              </p>
            </div>
          );
        })}
      </div>

      <p className="mt-3 h-4 truncate font-mono text-[11px] text-white/45" aria-live="polite">
        <span className="text-white/30">›</span> {log}
      </p>

      <button
        type="button"
        onClick={deploy}
        disabled={running}
        className={`mt-4 flex h-11 w-full items-center justify-center gap-2 rounded-full text-[14px] font-semibold transition-[background-color,color,transform] duration-300 active:scale-[0.98] ${
          live ? "bg-emerald-400 text-[#06281b]" : "bg-white text-[#141417] disabled:bg-white/15 disabled:text-white/60"
        }`}
      >
        {live ? (
          <>
            <Check className="size-4" /> Live in 3.3s
          </>
        ) : running ? (
          <>
            <span className="size-3.5 animate-spin rounded-full border-2 border-white/25 border-t-white" />
            Deploying…
          </>
        ) : (
          <>
            Deploy <kbd className="rounded bg-black/10 px-1.5 font-mono text-[11px]">↵</kbd>
          </>
        )}
      </button>
      <div className="mt-2 flex h-5 items-center justify-center">
        {live || phase === "idle" ? (
          <button
            type="button"
            onClick={rollback}
            disabled={!live}
            className="text-[12px] text-white/50 underline-offset-2 transition-opacity hover:text-white hover:underline disabled:opacity-0"
          >
            Roll back
          </button>
        ) : null}
      </div>
    </Card>
  );
}
