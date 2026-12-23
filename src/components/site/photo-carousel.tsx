"use client";

import { useState } from "react";

import { ArrowLeft, ArrowRight } from "@/components/site/icons";
import { responsive } from "@/lib/image";

// Crossfading photo carousel with a "1/5" counter (announced politely) and
// round arrow buttons that wrap around.
export function PhotoCarousel({ photos, name }: { photos: string[]; name: string }) {
  const [i, setI] = useState(0);
  const n = photos.length;

  if (!n) {
    return (
      <div className="grid aspect-[4/5] place-items-center rounded-2xl border border-dashed border-line bg-ground p-6 text-center text-muted">
        Photos go here: add them to About → Photo strip images in Payload.
      </div>
    );
  }

  const go = (d: number) => setI((v) => (v + d + n) % n);

  return (
    <div className="group relative aspect-[4/5] overflow-hidden rounded-2xl bg-ground" role="region" aria-roledescription="carousel" aria-label={`Photos of ${name}`}>
      {photos.map((src, idx) => (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          key={src}
          {...responsive(src, "(max-width: 960px) 100vw, 40vw")}
          alt={idx === i ? `${name}, photo ${idx + 1} of ${n}` : ""}
          aria-hidden={idx !== i}
          className="absolute inset-0 h-full w-full object-cover transition-opacity duration-[450ms] ease-glide"
          style={{ opacity: idx === i ? 1 : 0 }}
          loading={idx === 0 ? "eager" : "lazy"}
        />
      ))}
      {n > 1 ? (
        <>
          <span className="tabular absolute right-3 top-3 rounded-lg bg-ink/55 px-2.5 py-1 font-mono text-[12px] text-white backdrop-blur-md" aria-live="polite">
            {i + 1}/{n}
          </span>
          {/* Arrows on either side, vertically centred. */}
          <div className="pointer-events-none absolute inset-x-3 top-1/2 flex -translate-y-1/2 justify-between">
            {[
              { d: -1, label: "Previous photo", icon: <ArrowLeft className="h-4 w-4 transition-transform group-hover/btn:-translate-x-0.5" /> },
              { d: 1, label: "Next photo", icon: <ArrowRight className="h-4 w-4 transition-transform group-hover/btn:translate-x-0.5" /> },
            ].map((b) => (
              <button
                key={b.d}
                type="button"
                onClick={() => go(b.d)}
                aria-label={b.label}
                className="group/btn pointer-events-auto grid h-10 w-10 place-items-center rounded-full bg-white text-ink shadow-md transition-transform duration-300 ease-spring hover-fine:scale-[1.06]"
              >
                {b.icon}
              </button>
            ))}
          </div>
        </>
      ) : null}
    </div>
  );
}
