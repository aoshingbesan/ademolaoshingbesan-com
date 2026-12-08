"use client";

import { useEffect, useRef, useState } from "react";

import { ArrowLeft, ArrowRight } from "@/components/site/icons";

// One featured quote at a time, large, with back / forward buttons. Rotates
// on its own every 7s; pauses on hover or focus, and never auto-rotates for
// prefers-reduced-motion. Using the arrows restarts the 7s timer.

export type Testimonial = { quote: string; name: string; role?: string | null };

export function Testimonials({ items }: { items: Testimonial[] }) {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const n = items.length;

  useEffect(() => {
    if (n < 2 || paused) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = window.setTimeout(() => setI((v) => (v + 1) % n), 7000);
    return () => clearTimeout(t);
  }, [i, n, paused]);

  if (!n) return null;
  const t = items[i];

  return (
    <div
      ref={rootRef}
      className="relative overflow-hidden rounded-2xl bg-ground p-6 sm:p-8"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={(e) => {
        if (!rootRef.current?.contains(e.relatedTarget as Node)) setPaused(false);
      }}
      data-lane={i % 2 ? "engineering" : "design"}
    >
      <span aria-hidden className="pointer-events-none absolute -top-6 right-5 select-none font-semibold text-[160px] leading-none text-mode opacity-20">
        &rdquo;
      </span>

      <figure key={i} className="anim-enter relative" aria-live="polite">
        <blockquote className="pr-10 text-[20px] font-medium leading-[1.45] tracking-[-0.01em]">
          &ldquo;{t.quote}&rdquo;
        </blockquote>
      </figure>

      <div className="mt-5 flex items-center justify-between gap-4">
        <p key={`by-${i}`} className="anim-enter">
          <span className="font-medium">{t.name}</span>
          {t.role ? <span className="text-muted"> · {t.role}</span> : null}
        </p>
        {n > 1 ? (
          <div className="flex shrink-0 items-center gap-2">
            <span className="tabular mr-1 font-mono text-[12px] text-faint">
              {i + 1}/{n}
            </span>
            {[
              { d: -1, label: "Previous testimonial", icon: <ArrowLeft className="h-4 w-4" /> },
              { d: 1, label: "Next testimonial", icon: <ArrowRight className="h-4 w-4" /> },
            ].map((b) => (
              <button
                key={b.d}
                type="button"
                onClick={() => setI((v) => (v + b.d + n) % n)}
                aria-label={b.label}
                className="grid h-9 w-9 place-items-center rounded-full bg-surface text-ink shadow-sm ring-1 ring-line transition-transform duration-300 ease-spring hover-fine:scale-[1.06]"
              >
                {b.icon}
              </button>
            ))}
          </div>
        ) : null}
      </div>
    </div>
  );
}
