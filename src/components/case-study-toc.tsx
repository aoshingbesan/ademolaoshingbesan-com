"use client";

import { useEffect, useRef, useState } from "react";

// Scroll-spy rail listing each Text Section's eyebrow label, highlighting
// whichever one is currently in view. `position: sticky` (not `fixed`) so it
// only holds in place while its containing block — the case study content
// section, see the [slug] page — is on screen, then scrolls away naturally
// with the rest of that section instead of floating over the hero or the
// next-project footer. Only rendered on wide screens, in the layout's own
// left gutter column — see the grid in the page that renders this.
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

  if (items.length < 1) return null;

  return (
    <nav aria-label="Case study sections" className="sticky top-24">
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
