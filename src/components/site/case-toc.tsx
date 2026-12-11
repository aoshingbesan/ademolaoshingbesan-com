"use client";

import { useEffect, useState } from "react";

// "On this page" for the case study's side card. The chapter you're reading
// darkens and its dot grows and takes the lane colour.
export function CaseToc({
  items,
  heading = "On this page",
}: {
  items: { id: string; label: string }[];
  heading?: string;
}) {
  const [activeId, setActiveId] = useState(items[0]?.id);

  useEffect(() => {
    const visible = new Map<string, number>();
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) visible.set(entry.target.id, entry.boundingClientRect.top);
          else visible.delete(entry.target.id);
        }
        if (visible.size) setActiveId([...visible.entries()].sort((a, b) => a[1] - b[1])[0][0]);
      },
      { rootMargin: "-15% 0px -65% 0px" },
    );
    items.forEach((item) => {
      const el = document.getElementById(item.id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, [items]);

  if (!items.length) return null;

  return (
    <nav aria-label={heading}>
      <h2 className="label mb-2 text-faint">{heading}</h2>
      <ul>
        {items.map((item) => {
          const active = item.id === activeId;
          return (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                aria-current={active ? "location" : undefined}
                className={`flex items-center gap-3 rounded-lg py-[2px] leading-5 transition-colors ${active ? "font-medium text-ink" : "text-muted hover:text-ink"}`}
              >
                <span
                  className={`h-1.5 w-1.5 shrink-0 rounded-full transition-[transform,background-color] duration-300 ease-spring ${active ? "scale-[1.35] bg-mode" : "bg-faint/40"}`}
                  aria-hidden
                />
                <span className="truncate">{item.label}</span>
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
