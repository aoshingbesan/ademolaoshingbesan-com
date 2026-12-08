// The site's one organising idea: every piece of work sits on the Design side,
// the Engineering side, or (for About rows) both. See REFERENCE_ANALYSIS.md §11.

export type Lane = "design" | "engineering";
export type LaneFilter = Lane | "all";

export const LANES: Lane[] = ["design", "engineering"];

export const LANE_LABEL: Record<Lane, string> = {
  design: "Design",
  engineering: "Engineering",
};

export function parseLane(value: unknown): LaneFilter {
  return value === "design" || value === "engineering" ? value : "all";
}

export function otherLane(lane: Lane): Lane {
  return lane === "design" ? "engineering" : "design";
}

export function laneHref(lane: LaneFilter): string {
  return lane === "all" ? "/" : `/?lane=${lane}`;
}

const DESIGN_HINT = /\bdesign(ing|ed|er)?\b|\bux\b|\bui\b|research|brand/i;
const ENGINEERING_HINT =
  /engineer|develop|frontend|front-end|\bbuil(d|t)|\bcode|software|\bweb\b|website|web app|automation|\bapi\b/i;

// Projects without a Lane set in Payload still need a side. The Lane field
// always wins; otherwise guess from the title and category ("Designing…" or
// "Product Design" → Design; web, automation, frontend… → Engineering).
// Set Lane in Payload for anything the guess gets wrong.
export function resolveLane(
  lane: string | null | undefined,
  category?: string | null,
  title?: string | null,
): Lane {
  if (lane === "design" || lane === "engineering") return lane;
  if (category && DESIGN_HINT.test(category)) return "design";
  if (title && DESIGN_HINT.test(title)) return "design";
  if (category && ENGINEERING_HINT.test(category)) return "engineering";
  if (title && ENGINEERING_HINT.test(title)) return "engineering";
  return "design";
}
