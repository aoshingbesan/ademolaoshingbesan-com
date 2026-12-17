"use client";

import { useState } from "react";

import { Card } from "./kit";

// Tap "Next update": the parcel slides along the route stop by stop, the
// latest event and ETA change, and a DELIVERED stamp lands at the end.

const STOPS = [
  { label: "Booked", event: "Label created in Lagos", time: "Mon 09:12", eta: "Arrives Fri" },
  { label: "Picked up", event: "Collected from the seller", time: "Mon 14:40", eta: "Arrives Fri" },
  { label: "In transit", event: "Departed Lagos hub (LOS)", time: "Tue 06:05", eta: "Arrives Thu" },
  { label: "Customs", event: "Cleared customs in Nairobi", time: "Wed 11:30", eta: "Arrives today" },
  { label: "Delivered", event: "Left with reception", time: "Thu 10:18", eta: "Delivered" },
];

export function ShipmentCard() {
  const [step, setStep] = useState(1);
  const last = STOPS.length - 1;
  const done = step === last;
  const stop = STOPS[step];
  const pct = (step / last) * 100;

  return (
    <Card accent="#ea580c">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-[11px] text-muted">Parcel · LDX-20481</p>
          <p className="mt-1 text-[17px] font-semibold leading-tight">Ceramic mugs ×6</p>
        </div>
        <span
          className={`rounded-full px-2 py-0.5 text-[11px] font-medium transition-colors duration-500 ${
            done ? "bg-emerald-500/15 text-emerald-700" : "bg-ground text-muted"
          }`}
        >
          {stop.eta}
        </span>
      </div>

      <div className="mt-5 flex items-end justify-between text-[22px] font-semibold tracking-tight">
        <span>LOS</span>
        <span className="mb-1.5 text-[11px] font-normal text-muted">3,850 km</span>
        <span>NBO</span>
      </div>

      {/* Route */}
      <div className="relative mt-3 h-6">
        <div className="absolute inset-x-1 top-1/2 h-0 -translate-y-1/2 border-t-2 border-dashed border-line" />
        <div
          className="absolute left-1 top-1/2 h-0.5 -translate-y-1/2 rounded-full bg-(--accent) transition-[width] duration-700 ease-glide"
          style={{ width: `calc((100% - 8px) * ${pct / 100})` }}
        />
        {STOPS.map((s, i) => (
          <span
            key={s.label}
            className={`absolute top-1/2 size-2 -translate-x-1/2 -translate-y-1/2 rounded-full ring-2 ring-surface transition-colors duration-500 ${
              i <= step ? "bg-(--accent)" : "bg-line"
            }`}
            style={{ left: `calc(4px + (100% - 8px) * ${i / last})` }}
          />
        ))}
        <span
          className="absolute top-1/2 grid size-7 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-(--accent) text-white shadow-md transition-[left] duration-700 ease-spring"
          style={{ left: `calc(4px + (100% - 8px) * ${pct / 100})` }}
          aria-hidden
        >
          <svg viewBox="0 0 16 16" className="size-3.5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round">
            <path d="M2.5 5.2 8 2.5l5.5 2.7v5.6L8 13.5l-5.5-2.7z" />
            <path d="M2.5 5.2 8 8l5.5-2.8M8 8v5.5" />
          </svg>
        </span>
      </div>
      <div className="mt-1.5 flex justify-between text-[10px] text-faint">
        <span>Lagos</span>
        <span>Nairobi</span>
      </div>

      {/* Latest event */}
      <div className="relative mt-4 rounded-2xl bg-(--accent)/8 px-3.5 py-3">
        <div key={step} className="anim-enter">
          <p className="text-[11px] text-muted">
            {stop.label} · {stop.time}
          </p>
          <p className="mt-0.5 text-[13px] font-medium">{stop.event}</p>
        </div>
        {done ? (
          <span
            className="pg-stamp pointer-events-none absolute right-3 top-3 rotate-[-12deg] bg-surface/80 rounded-md border-2 border-emerald-600 px-2 py-0.5 font-mono text-[12px] font-bold tracking-widest text-emerald-600"
            aria-hidden
          >
            DELIVERED
          </span>
        ) : null}
      </div>

      <button
        type="button"
        onClick={() => setStep(done ? 0 : step + 1)}
        className="mt-4 h-10 w-full rounded-full bg-(--accent) text-[13px] font-semibold text-white transition-transform active:scale-[0.98]"
      >
        {done ? "Track another parcel" : "Next update"}
      </button>
      <p className="sr-only" aria-live="polite">
        {stop.label}: {stop.event}
      </p>
    </Card>
  );
}
