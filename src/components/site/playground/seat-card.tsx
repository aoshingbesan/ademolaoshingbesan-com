"use client";

import { useState } from "react";

import { Card, Check, naira, useTween } from "./kit";

// Pick bus seats: taken seats are greyed out, picks pop in with their number,
// the total rolls, and Book turns your picks into held seats.

const FARE = 6500;
const ROWS = 5;
const TAKEN = new Set(["1A", "1B", "2D", "3C", "4A", "5B", "5C"]);
const MAX = 4;

export function SeatCard() {
  const [picked, setPicked] = useState<string[]>(["3A"]);
  const [booked, setBooked] = useState(false);
  const total = useTween(picked.length * FARE, 500);

  function toggle(id: string) {
    if (booked || TAKEN.has(id)) return;
    if (picked.includes(id)) setPicked(picked.filter((p) => p !== id));
    else if (picked.length < MAX) setPicked([...picked, id]);
  }

  return (
    <Card accent="#0d9488">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-[11px] text-muted">Lagos → Ibadan · Sat 07:30</p>
          <p className="mt-1 text-[15px] font-semibold">Choose your seats</p>
        </div>
        <span className="rounded-full bg-ground px-2 py-0.5 text-[11px] text-muted">{naira(FARE)} each</span>
      </div>

      <div className="mx-auto mt-4 w-fit rounded-[18px] bg-ground px-4 pb-3 pt-2">
        <div className="mb-2 flex justify-end">
          <span className="text-[9px] uppercase tracking-wider text-faint">Driver</span>
        </div>
        <div className="grid grid-cols-[repeat(2,28px)_14px_repeat(2,28px)] gap-1.5">
          {Array.from({ length: ROWS }, (_, r) =>
            ["A", "B", null, "C", "D"].map((col) => {
              if (!col) return <span key={`${r}-aisle`} />;
              const id = `${r + 1}${col}`;
              const taken = TAKEN.has(id);
              const mine = picked.includes(id);
              return (
                <button
                  key={id}
                  type="button"
                  disabled={taken || booked}
                  onClick={() => toggle(id)}
                  aria-pressed={mine}
                  aria-label={`Seat ${id}${taken ? ", taken" : ""}`}
                  className={`grid h-7 place-items-center rounded-t-lg rounded-b-sm text-[9px] font-semibold transition-[background-color,color,transform] duration-300 ease-spring ${
                    mine
                      ? booked
                        ? "bg-emerald-500 text-white"
                        : "scale-110 bg-(--accent) text-white"
                      : taken
                        ? "cursor-not-allowed bg-line text-transparent"
                        : "bg-surface text-faint ring-1 ring-line hover-fine:bg-(--accent)/15"
                  }`}
                >
                  {mine && booked ? <Check className="size-3" /> : id}
                </button>
              );
            }),
          )}
        </div>
      </div>

      <div className="mt-3 flex justify-center gap-3 text-[10px] text-muted">
        <span className="flex items-center gap-1"><span className="size-2.5 rounded-sm bg-surface ring-1 ring-line" /> Free</span>
        <span className="flex items-center gap-1"><span className="size-2.5 rounded-sm bg-(--accent)" /> Yours</span>
        <span className="flex items-center gap-1"><span className="size-2.5 rounded-sm bg-line" /> Taken</span>
      </div>

      <div className="mt-4 flex items-center gap-3">
        <div className="min-w-0 flex-1">
          <p className="truncate text-[11px] text-muted">{picked.length ? picked.join(", ") : "No seats yet"}</p>
          <p className="tabular text-[18px] font-semibold leading-tight">{naira(total)}</p>
        </div>
        <button
          type="button"
          disabled={!picked.length}
          onClick={() => setBooked(!booked)}
          className={`h-10 shrink-0 rounded-full px-4 text-[13px] font-semibold transition-colors duration-300 active:scale-[0.98] disabled:opacity-40 ${
            booked ? "bg-emerald-500 text-white" : "bg-(--accent) text-white"
          }`}
        >
          {booked ? "Booked · Change" : `Book ${picked.length || ""} ${picked.length === 1 ? "seat" : "seats"}`}
        </button>
      </div>
    </Card>
  );
}
