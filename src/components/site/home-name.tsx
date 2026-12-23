"use client";

import { useSearchParams } from "next/navigation";

import { NameBlock } from "@/components/site/identity";
import { LANE_LABEL, parseLane } from "@/lib/lanes";

// Home's name block: a hint to play with the characters, which turns into
// "The Design side of" / "The Engineering side of" once a side is picked.
export function HomeName({ name }: { name: string }) {
  const lane = parseLane(useSearchParams().get("lane"));
  return (
    <NameBlock
      compact
      eyebrow={
        lane === "all" ? undefined : (
          <span key={lane} className="anim-enter inline-block" data-lane={lane}>
            The <span className="text-mode">{LANE_LABEL[lane]}</span> side of
          </span>
        )
      }
      title={name}
      subtitle={
        <span className="label inline-flex items-center gap-1.5 text-faint">
          {lane === "all" ? "Pick a side" : "Tap again for both"}
          <span className="inline-block animate-[bob_1.6s_ease-in-out_infinite]" aria-hidden>
            ↓
          </span>
        </span>
      }
    />
  );
}
