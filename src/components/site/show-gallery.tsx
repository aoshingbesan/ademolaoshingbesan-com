"use client";

import { useCallback, useEffect, useState } from "react";

import { ArrowLeft, ArrowRight } from "@/components/site/icons";
import type { ShowItem } from "@/lib/case-study";
import { responsive } from "@/lib/image";

// The Show view: designs as a gallery. Full-width items take a whole row;
// the rest flow into the same two-column staggered gallery as Home. Each
// design is framed on a mat; clicking one opens a full-screen viewer with
// arrows, keyboard (← → Esc) and a counter.

type Segment = { wide: true; item: ShowItem } | { wide: false; items: ShowItem[] };

function segments(items: ShowItem[]): Segment[] {
  const out: Segment[] = [];
  for (const item of items) {
    if (item.wide) out.push({ wide: true, item });
    else {
      const last = out[out.length - 1];
      if (last && !last.wide) last.items.push(item);
      else out.push({ wide: false, items: [item] });
    }
  }
  return out;
}

const clampAspect = (a: number) => Math.min(Math.max(a, 0.6), 2.2);

export function ShowGallery({ items }: { items: ShowItem[] }) {
  const [open, setOpen] = useState<number | null>(null);
  const indexOf = (item: ShowItem) => items.indexOf(item);

  return (
    <section aria-label="Designs">
      <div className="space-y-6">
        {segments(items).map((seg, si) =>
          seg.wide ? (
            <Design key={seg.item.id} item={seg.item} onOpen={() => setOpen(indexOf(seg.item))} />
          ) : (
            <div key={`seg-${si}`} className="flex flex-col gap-6 @min-[34rem]:flex-row">
              {[0, 1].map((col) => (
                <div key={col} className="flex min-w-0 flex-1 flex-col gap-6">
                  {seg.items
                    .filter((_, i) => i % 2 === col)
                    .map((item) => (
                      <Design key={item.id} item={item} onOpen={() => setOpen(indexOf(item))} />
                    ))}
                </div>
              ))}
            </div>
          ),
        )}
      </div>
      {open !== null ? <Viewer items={items} index={open} onIndex={setOpen} onClose={() => setOpen(null)} /> : null}
    </section>
  );
}

function Design({ item, onOpen }: { item: ShowItem; onOpen: () => void }) {
  return (
    <figure id={item.id} className="scroll-mt-8">
      <button
        type="button"
        onClick={onOpen}
        data-track="design_opened"
        data-track-design={item.title || item.caption || item.id}
        aria-label={`Open ${item.title || item.caption || "design"} full screen`}
        className="group block w-full cursor-zoom-in rounded-[14px] bg-ground p-[3.5%] text-left"
      >
        <span className="block overflow-hidden rounded-[10px] shadow-[0_10px_28px_-14px_rgb(0_0_0/0.45)]" style={{ aspectRatio: clampAspect(item.aspect) }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            {...responsive(item.url, "(max-width: 960px) 100vw, 60vw")}
            alt={item.title || item.caption || ""}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover object-top transition-transform duration-500 ease-glide group-hover-fine:scale-[1.02]"
          />
        </span>
      </button>
      {item.title || item.caption ? (
        <figcaption className="mt-2.5 px-1">
          {item.title ? <span className="block font-medium">{item.title}</span> : null}
          {item.caption ? <span className="mt-0.5 block leading-5 text-muted">{item.caption}</span> : null}
        </figcaption>
      ) : null}
    </figure>
  );
}

function Viewer({
  items,
  index,
  onIndex,
  onClose,
}: {
  items: ShowItem[];
  index: number;
  onIndex: (i: number) => void;
  onClose: () => void;
}) {
  const n = items.length;
  const go = useCallback((d: number) => onIndex((index + d + n) % n), [index, n, onIndex]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [go, onClose]);

  const item = items[index];
  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={item.title || item.caption || `Design ${index + 1} of ${n}`}
      className="fixed inset-0 z-[80] flex flex-col bg-black/90 backdrop-blur-sm"
      onClick={onClose}
    >
      <div className="flex items-center justify-between px-5 py-4 text-white">
        <span className="font-mono text-[12px] tabular-nums opacity-70">
          {index + 1}/{n}
        </span>
        <button type="button" onClick={onClose} className="rounded-full bg-white/10 px-3 py-1.5 text-[13px] font-medium hover:bg-white/20" autoFocus>
          Close
        </button>
      </div>
      <div className="relative flex min-h-0 flex-1 items-center justify-center px-16 pb-4" onClick={(e) => e.stopPropagation()}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img key={item.id} {...responsive(item.url, "100vw", 85)} alt={item.title || item.caption || ""} className="anim-enter max-h-full max-w-full rounded-lg object-contain" />
        {n > 1 ? (
          <>
            <button type="button" onClick={() => go(-1)} aria-label="Previous design" className="absolute left-4 grid h-11 w-11 place-items-center rounded-full bg-white text-[#18181b] shadow-lg">
              <ArrowLeft className="h-4 w-4" />
            </button>
            <button type="button" onClick={() => go(1)} aria-label="Next design" className="absolute right-4 grid h-11 w-11 place-items-center rounded-full bg-white text-[#18181b] shadow-lg">
              <ArrowRight className="h-4 w-4" />
            </button>
          </>
        ) : null}
      </div>
      {item.title || item.caption ? (
        <p className="px-6 pb-6 text-center text-white/85" onClick={(e) => e.stopPropagation()}>
          {item.title ? <span className="font-medium text-white">{item.title}</span> : null}
          {item.title && item.caption ? " · " : null}
          {item.caption}
        </p>
      ) : null}
    </div>
  );
}
