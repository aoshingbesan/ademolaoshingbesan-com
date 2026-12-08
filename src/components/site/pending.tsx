"use client";

import { useLinkStatus } from "next/link";

// A tiny spinner shown inside a <Link> while its navigation is in flight, so
// a slow first load (e.g. a route compiling in dev) never looks like a dead
// click. Renders nothing at rest, so it takes no space. Must be rendered as a
// descendant of the Link.
export function Pending() {
  const { pending } = useLinkStatus();
  if (!pending) return null;
  return (
    <span
      aria-hidden
      className="ml-1 inline-block h-3 w-3 shrink-0 animate-spin rounded-full border-[1.5px] border-current border-r-transparent align-[-2px] opacity-70"
    />
  );
}
