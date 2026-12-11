import Link from "next/link";

import { ArrowUpRight } from "@/components/site/icons";
import { Pending } from "@/components/site/pending";

// Inline link pill: mono label in a soft capsule with a dark ↗ circle.
// Used for the "Check out my PLAYGROUND / Learn more ABOUT ME / See my
// RÉSUMÉ" lines. `external` opens in a new tab (e.g. the résumé PDF).
const PILL =
  "group label ml-1 inline-flex items-center gap-2 rounded-full bg-ground py-1 pl-3 pr-1 align-middle text-[13px] text-ink transition-colors hover:bg-line";

function Arrow() {
  return (
    <span className="grid h-6 w-6 place-items-center rounded-full bg-ink text-on-ink">
      <ArrowUpRight className="h-3 w-3 transition-transform duration-300 ease-spring group-hover-fine:-translate-y-px group-hover-fine:translate-x-px" />
    </span>
  );
}

export function PillLink({
  href,
  external = false,
  children,
}: {
  href: string;
  external?: boolean;
  children: React.ReactNode;
}) {
  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={PILL}>
        {children}
        <span className="sr-only"> (opens in a new tab)</span>
        <Arrow />
      </a>
    );
  }
  return (
    <Link href={href} className={PILL}>
      {children}
      <Pending />
      <Arrow />
    </Link>
  );
}
