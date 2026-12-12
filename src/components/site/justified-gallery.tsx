"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { responsive } from "@/lib/image";

// Playground gallery: the same two-column staggered gallery as the Home work
// grid. Visuals sit inset on a neutral mat at their natural shape (so artwork
// isn't cropped); experiments use their own colour as the mat and follow the
// Home tall/short rhythm. One DOM for both layouts: in single-column mode the
// columns become display:contents and CSS order restores list order.

export type GalleryItem = {
  key: string;
  kind: "experiment" | "visual";
  title: string;
  description?: string | null;
  imageUrl?: string;
  color?: string | null;
  aspect: number; // width / height (visuals: the image's own shape)
};

const RHYTHM = ["5/4", "3/2", "3/2", "5/4", "1/1", "16/10"];

export function JustifiedGallery({ items }: { items: GalleryItem[] }) {
  const type = useSearchParams().get("type");
  const filter = type === "experiments" ? "experiment" : type === "visuals" ? "visual" : "all";
  return <JustifiedGalleryView items={items} filter={filter} />;
}

export function JustifiedGalleryView({
  items,
  filter,
}: {
  items: GalleryItem[];
  filter: "all" | "experiment" | "visual";
}) {
  const shown = filter === "all" ? items : items.filter((it) => it.kind === filter);
  const columns: GalleryItem[][] = [[], []];
  shown.forEach((it, i) => columns[i % 2].push(it));

  const tabs = [
    { key: "all", label: "All", href: "/playground", n: items.length },
    { key: "experiment", label: "Experiments", href: "/playground?type=experiments", n: items.filter((i) => i.kind === "experiment").length },
    { key: "visual", label: "Visuals", href: "/playground?type=visuals", n: items.filter((i) => i.kind === "visual").length },
  ];

  return (
    <section aria-labelledby="pg-heading">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3 min-[961px]:pr-12">
        <h2 id="pg-heading" className="font-medium">
          Playground
        </h2>
        <div className="flex gap-1 rounded-full bg-ground p-1">
          {tabs.map((t) => (
            <Link
              key={t.key}
              href={t.href}
              scroll={false}
              aria-current={filter === t.key ? "page" : undefined}
              className="rounded-full px-3 py-1.5 font-medium text-muted transition-colors hover:text-ink aria-[current=page]:bg-ink aria-[current=page]:text-on-ink"
            >
              {t.label} <span className="tabular text-xs opacity-60">{t.n}</span>
            </Link>
          ))}
        </div>
      </div>

      {shown.length ? (
        <div key={filter} className="anim-enter flex flex-col gap-6 min-[601px]:max-[960px]:flex-row min-[1181px]:flex-row">
          {columns.map((col, ci) => (
            <div key={ci} className="contents min-w-0 flex-1 flex-col gap-6 min-[601px]:max-[960px]:flex min-[1181px]:flex">
              {col.map((it) => (
                <Tile key={it.key} item={it} index={shown.indexOf(it)} />
              ))}
            </div>
          ))}
        </div>
      ) : (
        <p className="rounded-2xl bg-ground px-5 py-10 text-center text-muted">Nothing here yet.</p>
      )}
    </section>
  );
}

function Tile({ item, index }: { item: GalleryItem; index: number }) {
  const style = { order: index, "--d": `${300 + index * 60}ms` } as React.CSSProperties;

  if (item.kind === "visual" && item.imageUrl) {
    // Natural shape, kept within sensible bounds.
    const ratio = Math.min(Math.max(item.aspect, 0.75), 1.8);
    return (
      <figure className="group anim-pop relative overflow-hidden rounded-[14px] bg-ground p-[4.5%]" style={style}>
        <div className="relative overflow-hidden rounded-[10px] shadow-[0_10px_28px_-14px_rgb(0_0_0/0.45)]" style={{ aspectRatio: ratio }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            {...responsive(item.imageUrl, "(max-width: 960px) 100vw, 40vw")}
            alt={item.title}
            loading={index < 2 ? "eager" : "lazy"}
            decoding="async"
            className="h-full w-full object-cover transition-transform duration-500 ease-glide group-hover-fine:scale-[1.03]"
          />
        </div>
        <figcaption className="mt-3 flex items-baseline justify-between gap-3 px-0.5">
          <span className="font-medium">{item.title}</span>
          <span className="label text-faint">Visual</span>
        </figcaption>
      </figure>
    );
  }

  return (
    <div
      className="anim-pop relative flex flex-col justify-between overflow-hidden rounded-[14px] p-5"
      style={{
        ...style,
        aspectRatio: RHYTHM[index % RHYTHM.length],
        background: item.color || "var(--ink)",
        color: item.color ? textOn(item.color) : "var(--on-ink)",
      }}
    >
      <span className="label">{item.kind === "experiment" ? "Experiment" : "Visual"}</span>
      <div>
        <p className="text-[19px] font-semibold leading-tight">{item.title}</p>
        {item.description ? <p className="mt-1.5 line-clamp-3 text-[13px] leading-5">{item.description}</p> : null}
      </div>
    </div>
  );
}

/** White or near-black text, whichever reads better on a card colour (WCAG contrast). */
function textOn(hex: string): string {
  const m = /^#?([0-9a-f]{6})$/i.exec(hex.trim());
  if (!m) return "#fff";
  const [r, g, b] = [0, 2, 4].map((i) => {
    const v = parseInt(m[1].slice(i, i + 2), 16) / 255;
    return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
  });
  const L = 0.2126 * r + 0.7152 * g + 0.0722 * b;
  const onWhite = 1.05 / (L + 0.05);
  const onInk = (L + 0.05) / (0.0093 + 0.05); // #18181b
  return onWhite >= onInk ? "#fff" : "#18181b";
}
