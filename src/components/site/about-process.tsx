"use client";

import { useEffect, useRef, useState } from "react";

// About page, "How I work": a statement, then the principles from Payload as
// a numbered timeline. As you scroll, the line fills down from step 01 and
// each number turns solid once the reading line passes it.

type Step = { title: string; description?: string | null };

export function ProcessTimeline({ steps }: { steps: Step[] }) {
  const dots = useRef<(HTMLSpanElement | null)[]>([]);
  const list = useRef<HTMLOListElement>(null);
  const [progress, setProgress] = useState(0); // 0..1 along the line
  const [span, setSpan] = useState({ top: 0, height: 0 }); // first to last dot, within the list
  const [reached, setReached] = useState(0); // how many dots are filled

  useEffect(() => {
    let raf = 0;
    const measure = () => {
      raf = 0;
      const centers = dots.current.map((d) => {
        const r = d?.getBoundingClientRect();
        return r ? r.top + r.height / 2 : 0;
      });
      if (!centers.length) return;
      const line = window.innerHeight * 0.62; // the "reading line"
      const first = centers[0];
      const last = centers[centers.length - 1];
      const top = list.current?.getBoundingClientRect().top ?? 0;
      setSpan({ top: first - top, height: last - first });
      setProgress(last === first ? 1 : Math.min(1, Math.max(0, (line - first) / (last - first))));
      setReached(centers.filter((c) => c <= line).length);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(measure);
    };
    measure();
    // Capture, so scrolling inside the page panel counts as well as the window.
    document.addEventListener("scroll", onScroll, { capture: true, passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      document.removeEventListener("scroll", onScroll, { capture: true });
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div className="@container">
      <p className="label mb-2 text-faint">Principles</p>
      <h2 id="how-heading" className="mb-3 text-[20px] font-medium tracking-[-0.01em]">
        How I work
      </h2>
      <p className="max-w-[38rem] leading-6">
        A drawing tells me if an idea is worth chasing. A screen tells me how it should feel. Only working software
        tells me how it really behaves, so I pick whichever one answers the question in front of me.
      </p>

      <ol ref={list} className="relative mt-6 rounded-2xl bg-ground p-5">
        {/* The line runs from the first number to the last. */}
        <span
          aria-hidden
          className="absolute left-[calc(1.25rem+14px)] w-[2px] -translate-x-1/2 rounded-full bg-line"
          style={{ top: span.top, height: span.height }}
        />
        <span
          aria-hidden
          className="absolute left-[calc(1.25rem+14px)] w-[2px] -translate-x-1/2 rounded-full bg-ink"
          style={{ top: span.top, height: span.height * progress }}
        />
        {steps.map((s, i) => {
          const on = i < reached;
          return (
            <li
              key={s.title}
              className="relative grid grid-cols-[28px_minmax(0,1fr)] gap-x-4 pb-7 last:pb-0 @min-[44rem]:grid-cols-[28px_minmax(0,0.85fr)_minmax(0,1.15fr)] @min-[44rem]:gap-x-6"
            >
              <span
                ref={(el) => {
                  dots.current[i] = el;
                }}
                className={`relative z-10 grid size-7 place-items-center rounded-full text-[10px] font-medium tabular transition-[background-color,color,box-shadow] duration-500 ${
                  on ? "bg-ink text-on-ink" : "bg-surface text-muted shadow-[inset_0_0_0_1.5px_var(--line)]"
                }`}
              >
                {String(i + 1).padStart(2, "0")}
              </span>
              <p className="pt-1 text-[16px] font-medium leading-snug">
                {s.title}
              </p>
              {s.description ? (
                <p className="col-start-2 mt-1 leading-5 text-muted @min-[44rem]:col-start-3 @min-[44rem]:mt-0 @min-[44rem]:pt-1">
                  {s.description}
                </p>
              ) : null}
            </li>
          );
        })}
      </ol>

    </div>
  );
}
