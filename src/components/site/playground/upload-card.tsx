"use client";

import { useEffect, useState } from "react";

import { Card, Check } from "./kit";

// Tap the drop zone: three files upload at their own speed. One fails part
// way and offers Retry; when all are in, the header says so.

const FILES = [
  { name: "brand-guidelines.pdf", size: 2.4, speed: 2.6, kind: "PDF", tint: "bg-red-500" },
  { name: "hero-shot.png", size: 4.1, speed: 1.7, kind: "PNG", tint: "bg-sky-500" },
  { name: "interview-notes.m4a", size: 9.8, speed: 1.1, kind: "M4A", tint: "bg-violet-500", failAt: 62 },
];

type Row = { pct: number; status: "up" | "done" | "failed" };

export function UploadCard() {
  const [rows, setRows] = useState<Row[] | null>(null);
  const [retried, setRetried] = useState(false);

  const active = rows?.some((r) => r.status === "up");
  useEffect(() => {
    if (!active) return;
    const id = window.setInterval(() => {
      setRows((prev) =>
        prev!.map((r, i) => {
          if (r.status !== "up") return r;
          const f = FILES[i];
          const pct = Math.min(100, r.pct + f.speed);
          if (f.failAt && !retried && pct >= f.failAt) return { pct: f.failAt, status: "failed" };
          return { pct, status: pct >= 100 ? "done" : "up" };
        }),
      );
    }, 40);
    return () => clearInterval(id);
  }, [active, retried]);

  const allDone = rows?.every((r) => r.status === "done");
  const doneCount = rows?.filter((r) => r.status === "done").length ?? 0;

  return (
    <Card accent="#0284c7">
      <div className="flex items-center justify-between">
        <p className="text-[15px] font-semibold">{allDone ? "All files uploaded" : "Upload files"}</p>
        {rows ? (
          <button
            type="button"
            onClick={() => {
              setRows(null);
              setRetried(false);
            }}
            className="text-[12px] text-muted hover:text-ink"
          >
            Clear
          </button>
        ) : null}
      </div>

      {!rows ? (
        <button
          type="button"
          onClick={() => setRows(FILES.map(() => ({ pct: 0, status: "up" })))}
          className="group mt-4 flex h-[188px] w-full flex-col items-center justify-center rounded-2xl border-2 border-dashed border-(--accent)/30 bg-(--accent)/5 text-center transition-colors hover-fine:border-(--accent)/50"
        >
          <span className="grid size-11 place-items-center rounded-full bg-surface shadow-sm transition-transform duration-300 ease-spring group-hover-fine:-translate-y-1">
            <svg viewBox="0 0 20 20" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
              <path d="M10 13V4M6.5 7.5 10 4l3.5 3.5M4 13.5v1A1.5 1.5 0 0 0 5.5 16h9a1.5 1.5 0 0 0 1.5-1.5v-1" />
            </svg>
          </span>
          <span className="mt-3 text-[13px] font-medium">Drop files here or tap to add</span>
          <span className="mt-0.5 text-[11px] text-muted">PDF, images, audio · up to 25 MB</span>
        </button>
      ) : (
        <ul className="mt-4 space-y-2.5">
          {FILES.map((f, i) => {
            const r = rows[i];
            return (
              <li
                key={f.name}
                className="anim-pop flex items-center gap-3 rounded-2xl bg-ground px-3 py-2.5"
                style={{ "--d": `${i * 90}ms` } as React.CSSProperties}
              >
                <span className={`grid size-9 shrink-0 place-items-center rounded-lg ${f.tint} text-[9px] font-bold text-white`}>
                  {f.kind}
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex items-baseline justify-between gap-2">
                    <p className="truncate text-[12px] font-medium">{f.name}</p>
                    {r.status === "done" ? (
                      <span className="grid size-4 shrink-0 place-items-center rounded-full bg-emerald-500 text-white">
                        <Check className="size-2.5" />
                      </span>
                    ) : r.status === "failed" ? (
                      <button
                        type="button"
                        onClick={() => {
                          setRetried(true);
                          setRows(rows.map((x, j) => (j === i ? { ...x, status: "up" } : x)));
                        }}
                        className="shrink-0 text-[11px] font-semibold text-red-600 hover:underline"
                      >
                        Retry
                      </button>
                    ) : (
                      <span className="tabular shrink-0 text-[11px] text-muted">{Math.floor(r.pct)}%</span>
                    )}
                  </div>
                  <div className="mt-1.5 h-1 overflow-hidden rounded-full bg-line">
                    <div
                      className={`h-full rounded-full transition-colors ${
                        r.status === "failed" ? "bg-red-500" : r.status === "done" ? "bg-emerald-500" : "bg-(--accent)"
                      }`}
                      style={{ width: `${r.pct}%` }}
                    />
                  </div>
                  <p className="mt-1 text-[10px] text-muted">
                    {r.status === "failed"
                      ? "Connection dropped"
                      : `${((f.size * r.pct) / 100).toFixed(1)} of ${f.size} MB`}
                  </p>
                </div>
              </li>
            );
          })}
        </ul>
      )}
      <p className="sr-only" aria-live="polite">
        {rows ? `${doneCount} of ${FILES.length} uploaded` : ""}
      </p>
    </Card>
  );
}
