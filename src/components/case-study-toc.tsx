"use client";

import { useEffect, useRef, useState } from "react";

// Sticky scroll-spy rail down the left edge, listing each Text Section's
// eyebrow label and highlighting whichever one is currently in view.
// Only rendered on wide screens — there's nowhere for it to sit otherwise.
export function CaseStudyToc({ items }: { items: { id: string; label: string }[] }) {
  const [activeId, setActiveId] = useState(items[0]?.id);
  const observer = useRef<IntersectionObserver | null>(null);

  useEffect(() => {
    const visible = new Map<string, number>();

    observer.current = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            visible.set(entry.target.id, entry.boundingClientRect.top);
          } else {
            visible.delete(entry.target.id);
          }
        }
        if (visible.size > 0) {
          // Whichever visible section is closest to the top of the viewport.
          const topMost = [...visible.entries()].sort((a, b) => a[1] - b[1])[0];
          setActiveId(topMost[0]);
        }
      },
      { rootMargin: "-10% 0px -70% 0px", threshold: 0 },
    );

    for (const item of items) {
      const el = document.getElementById(item.id);
      if (el) observer.current.observe(el);
    }

    return () => observer.current?.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (items.length < 2) return null;

  return (
    <nav
      aria-label="Case study sections"
      className="fixed left-8 top-1/2 hidden -translate-y-1/2 xl:block"
    >
      <ul className="space-y-3 border-l border-zinc-200">
        {items.map((item) => {
          const active = item.id === activeId;
          return (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                className={`-ml-px block border-l-2 py-0.5 pl-4 text-xs font-medium uppercase tracking-wide transition-colors ${
                  active
                    ? "border-indigo-600 text-zinc-900"
                    : "border-transparent text-zinc-400 hover:text-zinc-600"
                }`}
              >
                {item.label}
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
