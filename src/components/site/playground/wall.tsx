"use client";

import type { Experiment } from "@/lib/experiments";
import { LIVE } from "./index";

// The Playground wall: two staggered columns on wider screens (the same
// rhythm as the Home work grid), one column on phones. Each experiment sits
// on a soft mat with its title and a one-line note underneath. In single-column
// mode the columns become display:contents and CSS order keeps list order.

export function ExperimentWall({ experiments }: { experiments: Experiment[] }) {
  const items = experiments.filter((e) => LIVE[e.slug]);
  const columns: Experiment[][] = [[], []];
  items.forEach((e, i) => columns[i % 2].push(e));

  return (
    <section aria-labelledby="pg-heading">
      <div className="mb-5 flex flex-wrap items-baseline justify-between gap-3 min-[961px]:pr-12">
        <h2 id="pg-heading" className="font-medium">
          Playground
        </h2>
        <p className="text-[13px] text-muted">
          <span className="tabular">{items.length}</span> experiments · click, drag and type
        </p>
      </div>

      <div className="flex flex-col gap-6 min-[601px]:max-[960px]:flex-row min-[1181px]:flex-row">
        {columns.map((col, ci) => (
          <div key={ci} className="contents min-w-0 flex-1 flex-col gap-6 min-[601px]:max-[960px]:flex min-[1181px]:flex">
            {col.map((e) => {
              const index = items.indexOf(e);
              const Live = LIVE[e.slug];
              return (
                <figure
                  key={e.slug}
                  id={`exp-${e.slug}`}
                  className="anim-pop relative scroll-mt-6 rounded-[14px] bg-ground p-[4.5%]"
                  style={{ order: index, "--d": `${200 + index * 60}ms` } as React.CSSProperties}
                >
                  <div className="flex min-h-[300px] items-center justify-center py-4">
                    <Live />
                  </div>
                  <figcaption className="mt-3 px-0.5">
                    <span className="flex items-baseline justify-between gap-3">
                      <span className="font-medium">{e.title}</span>
                      <span className="label text-faint">{String(index + 1).padStart(2, "0")}</span>
                    </span>
                    <span className="mt-1 block text-[13px] leading-5 text-muted">{e.blurb}</span>
                  </figcaption>
                </figure>
              );
            })}
          </div>
        ))}
      </div>
    </section>
  );
}
