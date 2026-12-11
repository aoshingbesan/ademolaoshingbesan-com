import Link from "next/link";
import type { ReactNode } from "react";

// Tell | Show for a case study. Tell is the story (text + stats), Show is the
// designs. The server reads ?view=show and renders only the active view, so
// the page arrives complete (no client-side swap, no hydration mismatch) and
// a link can open straight onto the designs. Case studies without designs
// never render this switch.

export type CaseView = "tell" | "show";

export function parseCaseView(value: unknown): CaseView {
  return value === "show" ? "show" : "tell";
}

export function CaseViews({
  view,
  basePath,
  tell,
  show,
  tellCount,
  showCount,
}: {
  view: CaseView;
  basePath: string;
  tell: ReactNode;
  show: ReactNode;
  tellCount: number;
  showCount: number;
}) {
  return (
    <>
      <ViewSwitch view={view} basePath={basePath} tellCount={tellCount} showCount={showCount} />
      {view === "show" ? show : tell}
    </>
  );
}

// A medium segmented pill: icon, label and count per view; the one-line
// description shows as a tooltip.
function ViewSwitch({
  view,
  basePath,
  tellCount,
  showCount,
}: {
  view: CaseView;
  basePath: string;
  tellCount: number;
  showCount: number;
}) {
  const tabs: { key: CaseView; label: string; desc: string; count: string; href: string }[] = [
    {
      key: "tell",
      label: "Tell",
      desc: "The story: problem, process and results",
      count: `${tellCount} ${tellCount === 1 ? "chapter" : "chapters"}`,
      href: basePath,
    },
    {
      key: "show",
      label: "Show",
      desc: "The designs: screens and visuals",
      count: `${showCount} ${showCount === 1 ? "design" : "designs"}`,
      href: `${basePath}?view=show`,
    },
  ];
  return (
    <nav aria-label="Case study view" className="mb-8 flex flex-col items-center @container/sw">
      <p className="label mb-2.5 text-faint">Read the story or see the work</p>
      <div className="flex w-full gap-1 rounded-full bg-ground p-1.5 @min-[28rem]/sw:inline-flex @min-[28rem]/sw:w-auto">
        {tabs.map((t) => {
          const active = t.key === view;
          return (
            <Link
              key={t.key}
              href={t.href}
              scroll={false}
              aria-current={active ? "page" : undefined}
              title={t.desc}
              className={`inline-flex flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-full px-5 py-2.5 text-[15px] font-semibold transition-colors duration-300 @min-[28rem]/sw:flex-none ${
                active ? "bg-mode text-on-mode" : "text-muted hover:bg-surface hover:text-ink"
              }`}
            >
              {t.key === "tell" ? <TellIcon /> : <ShowIcon />}
              {t.label}
              <span className={`hidden text-[12px] font-normal @min-[28rem]/sw:inline ${active ? "opacity-80" : "text-faint"}`}>{t.count}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}

function TellIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-[18px] w-[18px]" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden>
      <path d="M4 6h16M4 12h16M4 18h10" />
    </svg>
  );
}

function ShowIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-[18px] w-[18px]" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <rect x="3" y="4" width="18" height="16" rx="2.5" />
      <circle cx="9" cy="10" r="1.8" />
      <path d="m21 16-5-5-9 9" />
    </svg>
  );
}
