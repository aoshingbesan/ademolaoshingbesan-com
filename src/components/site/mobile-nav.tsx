"use client";

import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";

import { ArrowRight, GitHubIcon, LinkedInIcon, MailIcon } from "@/components/site/icons";
import { setTheme, useTheme } from "@/components/site/theme-toggle";
import type { ProjectSummary } from "@/lib/payload-queries";
import { site } from "@/lib/site-data";

// ≤960px only. A frosted bar at the top: light / dark switch on the left,
// Menu on the right. The menu itself is just the pages (Work is home) and
// how to get in touch; the lane switch lives above the
// work on Home, and the chat is the floating character.

const PAGES = [
  { href: "/", label: "Work", sub: "Case studies & projects" },
  { href: "/about", label: "About me", sub: "Story & experience" },
  { href: "/playground", label: "Playground", sub: "Experiments & visuals" },
];

// `projects` is kept for call-site parity with the desktop nav.
export function MobileNav({ email }: { projects?: ProjectSummary[]; email: string }) {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [open, setOpen] = useState(false);
  const theme = useTheme();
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

  // Stagger the menu's rows in as it opens.
  let row = 0;
  const stagger = () => ({ "--i": row++ }) as React.CSSProperties;

  const dark = theme === "dark";
  const iconBtn = "grid h-11 w-11 place-items-center rounded-full bg-ground text-ink transition-transform active:scale-95";

  return (
    <div className="min-[961px]:hidden">
      {/* Top bar */}
      <div className="mnav-bar fixed inset-x-3 top-3 z-50 flex h-[52px] items-center justify-between rounded-full px-1.5">
        {/* Light / dark */}
        <button
          type="button"
          onClick={() => setTheme(dark ? "light" : "dark")}
          aria-label={`Switch to ${dark ? "light" : "dark"} mode`}
          className="relative grid h-10 w-[80px] grid-cols-2 items-center rounded-full bg-ground p-1"
        >
          <span
            className={`absolute bottom-1 left-1 top-1 w-[36px] rounded-full bg-surface shadow-[0_2px_8px_-3px_rgb(0_0_0/0.3)] transition-transform duration-400 ease-spring ${dark ? "translate-x-[36px]" : ""}`}
            aria-hidden
          />
          <svg viewBox="0 0 24 24" className={`relative mx-auto h-4 w-4 transition-colors ${dark ? "text-faint" : "text-ink"}`} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden>
            <circle cx="12" cy="12" r="4" />
            <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
          </svg>
          <svg viewBox="0 0 24 24" className={`relative mx-auto h-4 w-4 transition-colors ${dark ? "text-ink" : "text-faint"}`} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
            <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" />
          </svg>
        </button>

        {/* Menu */}
        <button
          type="button"
          onClick={() => {
            setOpen((o) => !o);
            setOpenedAt(here);
          }}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          className="flex h-10 items-center gap-2 rounded-full bg-ink pl-3.5 pr-3 text-[14px] font-medium text-on-ink"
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
        <ul>
          {PAGES.map((page) => (
            <li key={page.href} className="mnav-item" style={stagger()}>
              <Link
                href={page.href}
                aria-current={pathname === page.href ? "page" : undefined}
                className="flex items-center gap-3 rounded-2xl px-3.5 py-3.5 active:bg-ground aria-[current=page]:bg-ground"
              >
                <span className="min-w-0 flex-1">
                  <span className="block text-[17px] font-medium leading-tight tracking-[-0.01em]">{page.label}</span>
                  <span className="mt-0.5 block text-[13px] text-faint">{page.sub}</span>
                </span>
                {pathname === page.href ? (
                  <span className="label shrink-0 text-[10px] text-faint">Here</span>
                ) : (
                  <ArrowRight className="h-4 w-4 shrink-0 text-faint" />
                )}
              </Link>
            </li>
          ))}
          <li className="mnav-item" style={stagger()}>
            <Link
              href="/resume"
              aria-current={pathname === "/resume" ? "page" : undefined}
              className="flex items-center gap-3 rounded-2xl px-3.5 py-3.5 active:bg-ground aria-[current=page]:bg-ground"
            >
              <span className="min-w-0 flex-1">
                <span className="block text-[17px] font-medium leading-tight tracking-[-0.01em]">My résumé</span>
                <span className="mt-0.5 block text-[13px] text-faint">Experience, skills & tools</span>
              </span>
              {pathname === "/resume" ? (
                <span className="label shrink-0 text-[10px] text-faint">Here</span>
              ) : (
                <ArrowRight className="h-4 w-4 shrink-0 text-faint" />
              )}
            </Link>
          </li>
        </ul>

        {/* Get in touch */}
        <div className="mnav-item mx-1 mt-1 border-t border-line px-2.5 pb-2 pt-4" style={stagger()}>
          <p className="label text-faint">Get in touch</p>
          <div className="mt-3 flex items-center gap-2">
            <a href={`mailto:${email}`} aria-label="Email me" className={iconBtn}>
              <MailIcon className="h-[18px] w-[18px]" />
            </a>
            <a href={site.links.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn (opens in a new tab)" className={iconBtn}>
              <LinkedInIcon className="h-[18px] w-[18px]" />
            </a>
            <a href={`https://github.com/${site.githubUsername}`} target="_blank" rel="noopener noreferrer" aria-label="GitHub (opens in a new tab)" className={iconBtn}>
              <GitHubIcon className="h-[18px] w-[18px]" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
