"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

// Shared pieces for the live Playground experiments: the card shell, a
// number tween for rolling figures, and a tiny timer helper that cleans up.

export function Card({
  children,
  dark = false,
  accent = "#17171c",
  background,
  className = "",
}: {
  children: ReactNode;
  dark?: boolean;
  accent?: string; // the card's own colour: buttons, highlights, progress
  background?: string; // dark cards: their own fill
  className?: string;
}) {
  // .pg-card pins the colour tokens to fixed values, so the components look
  // the same whichever site theme is on (see globals.css).
  return (
    <div
      className={`pg-card relative w-full max-w-[320px] overflow-hidden rounded-[22px] p-5 text-left shadow-[0_1px_2px_rgb(0_0_0/0.05),0_14px_34px_-18px_rgb(0_0_0/0.35)] ${
        dark ? "text-white ring-1 ring-white/10" : "bg-surface text-ink ring-1 ring-line"
      } ${className}`}
      style={{ "--accent": accent, background: dark ? (background ?? "#141417") : undefined } as React.CSSProperties}
    >
      {children}
    </div>
  );
}

/** Eases a number towards `target`, so totals roll instead of jumping. */
export function useTween(target: number, ms = 650) {
  const [value, setValue] = useState(target);
  const current = useRef(target);
  useEffect(() => {
    const from = current.current;
    if (from === target) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const duration = reduce ? 0 : ms;
    const t0 = performance.now();
    let raf = 0;
    const tick = (now: number) => {
      const p = duration ? Math.min(1, (now - t0) / duration) : 1;
      const eased = 1 - Math.pow(1 - p, 3);
      current.current = from + (target - from) * eased;
      setValue(current.current);
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target, ms]);
  return value;
}

/** setTimeout that's cleared when the component unmounts or `clear()` runs. */
export function useTimers() {
  const ids = useRef<number[]>([]);
  useEffect(() => () => ids.current.forEach(clearTimeout), []);
  return {
    after(ms: number, fn: () => void) {
      ids.current.push(window.setTimeout(fn, ms));
    },
    clear() {
      ids.current.forEach(clearTimeout);
      ids.current = [];
    },
  };
}

export function Check({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" fill="none" className={className} aria-hidden>
      <path d="M3.5 8.5l3 3 6-7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export const naira = (n: number) => `₦${Math.round(n).toLocaleString("en-NG")}`;
