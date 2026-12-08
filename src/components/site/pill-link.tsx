import Link from "next/link";

import { ArrowUpRight } from "@/components/site/icons";
import { Pending } from "@/components/site/pending";

// Inline link pill: mono label in a soft capsule with a dark ↗ circle.
// Used for the "Check out my PLAYGROUND / Learn more ABOUT ME" lines.
export function PillLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link
      href={href}
      className="group label ml-1 inline-flex items-center gap-2 rounded-full bg-ground py-1 pl-3 pr-1 align-middle text-[13px] text-ink transition-colors hover:bg-line"
    >
      {children}
      <Pending />
      <span className="grid h-6 w-6 place-items-center rounded-full bg-ink text-on-ink">
        <ArrowUpRight className="h-3 w-3 transition-transform duration-300 ease-spring group-hover-fine:-translate-y-px group-hover-fine:translate-x-px" />
      </span>
    </Link>
  );
}
