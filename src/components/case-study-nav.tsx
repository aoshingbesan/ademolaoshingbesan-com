"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { NAV_ITEMS } from "@/components/nav";

// Deliberately different layout from the main SiteNav: "← Back" anchors the
// left side (case studies are a step down from /projects, not a top-level
// section), and the regular page links move to the right instead of the
// left. Same light theme, sticky behavior, and page-frame width as the rest
// of the site — only the arrangement changes.
export function CaseStudyNav() {
  const pathname = usePathname();

  return (
    <nav className="sticky top-0 z-50 bg-white px-6 py-6 sm:px-10">
      <div className="mx-auto flex max-w-5xl items-center justify-between">
        <Link
          href="/projects"
          className="flex items-center gap-1.5 font-mono text-sm text-zinc-500 transition-colors hover:text-zinc-900"
        >
          ← Back
        </Link>

        <div className="hidden items-center gap-5 font-mono text-sm sm:flex sm:gap-7">
          {NAV_ITEMS.map((item) => {
            const active =
              item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={
                  active
                    ? "font-medium text-zinc-900"
                    : "text-zinc-400 transition-colors hover:text-zinc-600"
                }
              >
                /{item.label}
              </Link>
            );
          })}
        </div>
      </div>
    </nav>
  );
}
