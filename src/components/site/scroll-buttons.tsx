"use client";

import { useEffect, useState } from "react";

// ↑ / ↓ jump buttons for long pages (case studies). Sit above the theme
// toggle. ↑ appears once you've scrolled; ↓ hides when you reach the bottom.
export function ScrollButtons() {
  const [atTop, setAtTop] = useState(true);
  const [atBottom, setAtBottom] = useState(false);

  useEffect(() => {
    const update = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setAtTop(window.scrollY < 300);
      setAtBottom(window.scrollY > max - 120);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  const go = (top: number) => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top, behavior: reduce ? "auto" : "smooth" });
  };

  const btn =
    "grid h-11 w-11 max-[960px]:h-10 max-[960px]:w-10 place-items-center rounded-full bg-surface text-ink shadow-[0_6px_18px_-8px_rgb(0_0_0/0.35)] ring-1 ring-line transition-[opacity,transform] duration-300 ease-spring hover-fine:-translate-y-0.5";

  return (
    <div className="fixed bottom-[108px] right-9 z-50 flex flex-col gap-2 max-[960px]:bottom-[72px] max-[960px]:right-5">
      <button
        type="button"
        onClick={() => go(0)}
        aria-label="Back to top"
        title="Back to top"
        tabIndex={atTop ? -1 : 0}
        className={`${btn} ${atTop ? "pointer-events-none scale-90 opacity-0" : "opacity-100"}`}
      >
        <svg viewBox="0 0 24 24" className="h-[18px] w-[18px]" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
          <path d="M12 19V5M5 12l7-7 7 7" />
        </svg>
      </button>
      <button
        type="button"
        onClick={() => go(document.documentElement.scrollHeight)}
        aria-label="Jump to the end"
        title="Jump to the end"
        tabIndex={atBottom ? -1 : 0}
        // Phones: only ↑ (thumb-scrolling down is easy; floating buttons crowd the text).
        className={`${btn} max-[960px]:hidden ${atBottom ? "pointer-events-none scale-90 opacity-0" : "opacity-100"}`}
      >
        <svg viewBox="0 0 24 24" className="h-[18px] w-[18px]" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
          <path d="M12 5v14M19 12l-7 7-7-7" />
        </svg>
      </button>
    </div>
  );
}
