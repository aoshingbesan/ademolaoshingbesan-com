"use client";

import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";

import { ChatBuddy } from "@/components/site/chat/chat-launcher";
import { chatLabelFor, useChat } from "@/components/site/chat/chat-context";
import { ArrowLeft, ArrowRight, GitHubIcon, LinkedInIcon, MailIcon, laneIcon } from "@/components/site/icons";
import { viewFor } from "@/components/site/side-nav";
import { setTheme, useTheme } from "@/components/site/theme-toggle";
import { LANE_LABEL, laneHref, parseLane, type LaneFilter } from "@/lib/lanes";
import type { ProjectSummary } from "@/lib/payload-queries";
import { site } from "@/lib/site-data";

// ≤960px only. A frosted bar at the top naming where you are, with one Menu
// button; the menu drops down under it. Case studies get ‹ › in the bar.

const LANES: LaneFilter[] = ["all", "design", "engineering"];

export function MobileNav({ projects, email }: { projects: ProjectSummary[]; email: string }) {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const view = viewFor(pathname);
  const lane = view === "home" ? parseLane(searchParams.get("lane")) : "all";
  const [open, setOpen] = useState(false);
  const theme = useTheme();
  const chat = useChat();
  const [openedAt, setOpenedAt] = useState(pathname + searchParams.toString());

  // Close when the route changes (adjusting state during render, not in an effect).
  const here = pathname + searchParams.toString();
  if (open && openedAt !== here) {
    setOpen(false);
    setOpenedAt(here);
  }

  // Esc closes; the page behind doesn't scroll while the menu is open.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    const root = document.documentElement;
    const prevOverflow = root.style.overflow;
    root.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      root.style.overflow = prevOverflow;
    };
  }, [open]);

  const slug = view === "case" ? pathname.split("/")[2] : null;
  const current = slug ? projects.find((p) => p.slug === slug) : undefined;
  const index = current ? projects.indexOf(current) : -1;
  const prev = index >= 0 ? projects[(index - 1 + projects.length) % projects.length] : undefined;
  const next = index >= 0 ? projects[(index + 1) % projects.length] : undefined;

  const title =
    view === "about"
      ? "About me"
      : view === "playground"
        ? "Playground"
        : view === "case"
          ? (current?.title ?? "Project")
          : lane === "all"
            ? "All work"
            : `${LANE_LABEL[lane]} work`;
  const dotLane = view === "case" ? current?.lane : lane !== "all" ? lane : undefined;

  const counts: Record<LaneFilter, number> = {
    all: projects.length,
    design: projects.filter((p) => p.lane === "design").length,
    engineering: projects.filter((p) => p.lane === "engineering").length,
  };
  const activeLane = view === "home" ? lane : null;
  const laneIndex = activeLane ? LANES.indexOf(activeLane) : -1;

  // Stagger the menu's rows in as it opens.
  let row = 0;
  const stagger = () => ({ "--i": row++ }) as React.CSSProperties;

  const toggle = () => {
    setOpen((o) => !o);
    setOpenedAt(here);
  };

  const iconBtn = "grid h-10 w-10 place-items-center rounded-full bg-ground text-ink transition-transform active:scale-95";

  return (
    <div className="min-[961px]:hidden">
      {/* Top bar */}
      <div className="mnav-bar fixed inset-x-3 top-3 z-50 flex h-[52px] items-center gap-1 rounded-full pl-4 pr-1.5">
        <button
          type="button"
          onClick={toggle}
          className="flex min-w-0 flex-1 items-center gap-2 py-2 text-left font-medium"
          aria-hidden
          tabIndex={-1}
        >
          <span className="h-2 w-2 shrink-0 rounded-full bg-mode" data-lane={dotLane} />
          <span className="truncate">{title}</span>
        </button>

        {view === "case" && prev && next && prev.slug !== slug ? (
          <>
            <Link href={`/projects/${prev.slug}`} aria-label={`Previous project: ${prev.title}`} className="grid h-10 w-10 shrink-0 place-items-center rounded-full text-muted active:bg-ground">
              <ArrowLeft className="h-4 w-4" />
            </Link>
            <Link href={`/projects/${next.slug}`} aria-label={`Next project: ${next.title}`} className="grid h-10 w-10 shrink-0 place-items-center rounded-full text-muted active:bg-ground">
              <ArrowRight className="h-4 w-4" />
            </Link>
          </>
        ) : null}

        <button
          type="button"
          onClick={toggle}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          className="flex h-10 shrink-0 items-center gap-2 rounded-full bg-ink pl-3.5 pr-3 text-[14px] font-medium text-on-ink"
        >
          {open ? "Close" : "Menu"}
          <span className={`mnav-burger ${open ? "is-open" : ""}`} aria-hidden>
            <span />
            <span />
          </span>
        </button>
      </div>

      {/* Scrim */}
      <div
        className={`fixed inset-0 z-40 bg-ground/70 backdrop-blur-[6px] transition-opacity duration-300 ${open ? "opacity-100" : "pointer-events-none opacity-0"}`}
        onClick={() => setOpen(false)}
        aria-hidden
      />

      {/* Menu */}
      <div
        id="mobile-menu"
        className={`mnav-sheet fixed inset-x-3 top-[72px] z-50 max-h-[calc(100dvh-88px)] overflow-auto overscroll-contain rounded-[24px] bg-surface p-2 ${open ? "is-open" : ""}`}
        inert={!open}
      >
        {/* Lanes: one slim segmented switch */}
        <div className="mnav-item relative grid grid-cols-3 rounded-full bg-ground p-1" style={stagger()}>
          {laneIndex >= 0 ? (
            <span
              className="absolute bottom-1 left-1 top-1 w-[calc((100%-8px)/3)] rounded-full bg-surface shadow-[0_2px_8px_-3px_rgb(0_0_0/0.25)] transition-transform duration-400 ease-spring"
              style={{ transform: `translateX(${laneIndex * 100}%)` }}
              aria-hidden
            />
          ) : null}
          {LANES.map((key) => {
            const on = activeLane === key;
            return (
              <Link
                key={key}
                href={laneHref(key)}
                data-lane={key === "all" ? undefined : key}
                aria-current={on ? "page" : undefined}
                className={`relative flex h-10 items-center justify-center gap-1.5 rounded-full text-[14px] font-medium ${on ? "text-ink" : "text-muted"}`}
              >
                {key !== "all" ? <span className="h-1.5 w-1.5 rounded-full bg-mode" aria-hidden /> : null}
                {key === "all" ? "All" : LANE_LABEL[key]}
                <span className="tabular text-[11px] text-faint">{counts[key]}</span>
              </Link>
            );
          })}
        </div>

        {/* Projects */}
        {projects.length ? (
          <>
            <p className="mnav-item label px-3 pb-1 pt-4 text-faint" style={stagger()}>
              Projects
            </p>
            <ul>
              {projects.map((p) => (
                <li key={p.slug} className="mnav-item" style={stagger()}>
                  <Link
                    href={`/projects/${p.slug}`}
                    aria-current={p.slug === slug ? "page" : undefined}
                    data-lane={p.lane}
                    className="flex items-center gap-3 rounded-2xl px-2 py-2 active:bg-ground aria-[current=page]:bg-ground"
                  >
                    <span
                      className="grid h-10 w-10 shrink-0 place-items-center rounded-xl text-mode"
                      style={{
                        background: p.brandColor || "color-mix(in srgb, var(--mode) 13%, var(--surface))",
                        color: p.brandColor ? "white" : undefined,
                      }}
                      aria-hidden
                    >
                      {laneIcon(p.lane, "h-4 w-4")}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-[15px] font-medium leading-tight">{p.title}</span>
                      <span className="mt-0.5 block text-[12px] text-faint">{LANE_LABEL[p.lane]}</span>
                    </span>
                    {p.slug === slug ? (
                      <span className="label shrink-0 pr-1 text-[10px] text-faint">Here</span>
                    ) : (
                      <ArrowRight className="h-4 w-4 shrink-0 text-faint" />
                    )}
                  </Link>
                </li>
              ))}
            </ul>
          </>
        ) : null}

        {/* Pages */}
        <div className="mnav-item mt-2 grid grid-cols-2 gap-2" style={stagger()}>
          {[
            { href: "/about", label: "About me", sub: "Story & experience" },
            { href: "/playground", label: "Playground", sub: "Experiments & visuals" },
          ].map((page) => (
            <Link
              key={page.href}
              href={page.href}
              aria-current={pathname === page.href ? "page" : undefined}
              className="relative rounded-2xl bg-ground px-3.5 pb-3 pt-3.5 transition-transform active:scale-[0.98] aria-[current=page]:ring-1 aria-[current=page]:ring-line"
            >
              <span className="block text-[15px] font-medium">{page.label}</span>
              <span className="mt-0.5 block pr-4 text-[12px] leading-snug text-faint">{page.sub}</span>
              <ArrowRight className="absolute right-3 top-3.5 h-3.5 w-3.5 -rotate-45 text-faint" />
            </Link>
          ))}
        </div>

        {/* AI chat */}
        <div className="mnav-item mt-2 rounded-2xl bg-[linear-gradient(110deg,var(--design),var(--engineering))] p-px" style={stagger()}>
          <button
            type="button"
            onClick={() => {
              setOpen(false);
              chat.setOpen(true);
            }}
            className="flex w-full items-center gap-3 rounded-[15px] bg-surface py-2.5 pl-2.5 pr-3.5 text-left active:bg-ground"
          >
            <ChatBuddy className="h-9 w-10 shrink-0" />
            <span className="min-w-0 flex-1">
              <span className="block text-[15px] font-medium leading-tight">{chatLabelFor(pathname)}</span>
              <span className="mt-0.5 block text-[12px] text-faint">AI chat · knows this site</span>
            </span>
            <ArrowRight className="h-4 w-4 shrink-0 text-muted" />
          </button>
        </div>

        {/* Contact + theme */}
        <div className="mnav-item mt-2 flex items-center gap-2 px-1 pb-1 pt-1" style={stagger()}>
          <a href={`mailto:${email}`} aria-label="Email me" className={iconBtn}>
            <MailIcon className="h-[17px] w-[17px]" />
          </a>
          <a href={site.links.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn (opens in a new tab)" className={iconBtn}>
            <LinkedInIcon className="h-[17px] w-[17px]" />
          </a>
          <a href={`https://github.com/${site.githubUsername}`} target="_blank" rel="noopener noreferrer" aria-label="GitHub (opens in a new tab)" className={iconBtn}>
            <GitHubIcon className="h-[17px] w-[17px]" />
          </a>

          <button
            type="button"
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
            className="relative ml-auto grid h-10 w-[88px] grid-cols-2 items-center rounded-full bg-ground p-1"
          >
            <span
              className={`absolute bottom-1 left-1 top-1 w-[40px] rounded-full bg-surface shadow-[0_2px_8px_-3px_rgb(0_0_0/0.3)] transition-transform duration-400 ease-spring ${theme === "dark" ? "translate-x-[40px]" : ""}`}
              aria-hidden
            />
            <svg viewBox="0 0 24 24" className={`relative mx-auto h-4 w-4 ${theme === "dark" ? "text-faint" : "text-ink"}`} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden>
              <circle cx="12" cy="12" r="4" />
              <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
            </svg>
            <svg viewBox="0 0 24 24" className={`relative mx-auto h-4 w-4 ${theme === "dark" ? "text-ink" : "text-faint"}`} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
              <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}
