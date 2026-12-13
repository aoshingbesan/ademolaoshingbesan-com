"use client";

import { useEffect, useRef, type ReactNode } from "react";

// Scroll reveal for everything below the first screen. Mark elements with
// data-reveal="soft" (wide panels: gentle rise) or data-reveal="pop" (small
// cards: rise + overshoot + alternating ±2.5° tilt). Cards that sit side by
// side in a row are detected automatically and pop left to right, 90ms
// apart. Each element reveals once. See REFERENCE_ANALYSIS.md §5.7.

export function RevealScope({ children, className }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    const els = Array.from(root.querySelectorAll<HTMLElement>("[data-reveal]"));
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      els.forEach((el) => el.classList.add("is-in"));
      return;
    }

    els
      .filter((el) => el.dataset.reveal === "pop")
      .forEach((el, i) => el.style.setProperty("--tilt", `${i % 2 ? 2.5 : -2.5}deg`));

    // Row stagger: siblings sharing a top edge pop in order.
    const parents = new Set(els.map((el) => el.parentElement));
    parents.forEach((parent) => {
      if (!parent) return;
      const kids = els.filter((el) => el.parentElement === parent);
      const rows = new Map<number, HTMLElement[]>();
      kids.forEach((el) => {
        const top = Math.round(el.getBoundingClientRect().top);
        rows.set(top, [...(rows.get(top) ?? []), el]);
      });
      rows.forEach((row) => {
        if (row.length > 1) row.forEach((el, i) => el.style.setProperty("--d", `${i * 90}ms`));
      });
    });

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-in");
            io.unobserve(entry.target);
          }
        }
      },
      { rootMargin: "0px 0px -8% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
