"use client";

import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";

import { ArrowLeft, ArrowRight, ChevronDown } from "@/components/site/icons";
import { viewFor } from "@/components/site/side-nav";
import { setTheme, useTheme } from "@/components/site/theme-toggle";
import { chatLabelFor, useChat } from "@/components/site/chat/chat-context";
import { LANE_LABEL, laneHref, parseLane, type LaneFilter } from "@/lib/lanes";
import type { ProjectSummary } from "@/lib/payload-queries";

// ≤960px only. A fixed pill at the top naming where you are; tapping it
// opens a sheet with every destination. Case studies get ← → either side.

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

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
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

  return (
    <div className="min-[961px]:hidden">
      <div className="fixed inset-x-0 top-3 z-50 flex items-center justify-center gap-2 px-3">
        {prev && prev.slug !== slug ? (
          <Link href={`/projects/${prev.slug}`} aria-label={`Previous project: ${prev.title}`} className="grid h-11 w-11 place-items-center rounded-full bg-surface shadow-[0_6px_16px_-8px_rgb(0_0_0/0.3)]">
            <ArrowLeft className="h-4 w-4" />
          </Link>
        ) : null}
        <button
          type="button"
          onClick={() => {
            setOpen((o) => !o);
            setOpenedAt(here);
          }}
          aria-expanded={open}
          aria-controls="mobile-menu"
          className="inline-flex h-11 min-w-0 max-w-[70vw] items-center gap-2 rounded-full bg-surface px-4 font-medium shadow-[0_6px_16px_-8px_rgb(0_0_0/0.3)]"
        >
          <span
            className="h-2 w-2 shrink-0 rounded-full bg-mode"
            data-lane={dotLane}
            aria-hidden
          />
          <span className="truncate">{title}</span>
          <ChevronDown className={`h-4 w-4 shrink-0 transition-transform ${open ? "rotate-180" : ""}`} />
        </button>
        {next && next.slug !== slug ? (
          <Link href={`/projects/${next.slug}`} aria-label={`Next project: ${next.title}`} className="grid h-11 w-11 place-items-center rounded-full bg-surface shadow-[0_6px_16px_-8px_rgb(0_0_0/0.3)]">
            <ArrowRight className="h-4 w-4" />
          </Link>
        ) : null}
      </div>

      <div
        className={`fixed inset-0 z-40 bg-ground/60 backdrop-blur-sm transition-opacity duration-200 ${open ? "opacity-100" : "pointer-events-none opacity-0"}`}
        onClick={() => setOpen(false)}
        aria-hidden
      />
      <div
        id="mobile-menu"
        className={`fixed inset-x-3 top-[64px] z-50 max-h-[calc(100vh-80px)] overflow-auto rounded-2xl bg-surface p-3 shadow-xl transition-[opacity,transform] duration-300 ease-glide ${open ? "opacity-100" : "pointer-events-none -translate-y-2 opacity-0"}`}
        inert={!open}
      >
        <p className="label px-2 pb-2 pt-1 text-faint">Work</p>
        <div className="grid grid-cols-3 gap-1.5">
          {(["all", "design", "engineering"] as LaneFilter[]).map((key) => (
            <Link
              key={key}
              href={laneHref(key)}
              data-lane={key === "all" ? undefined : key}
              className={`flex items-center justify-center gap-1.5 rounded-xl px-2 py-2.5 font-medium ${view === "home" && lane === key ? "bg-mode text-on-mode" : "bg-ground"}`}
            >
              {key === "all" ? "All" : LANE_LABEL[key]}
              <span className="tabular text-xs opacity-70">{counts[key]}</span>
            </Link>
          ))}
        </div>

        {projects.length ? (
          <ul className="mt-3 border-t border-line pt-2">
            {projects.map((p) => (
              <li key={p.slug}>
                <Link
                  href={`/projects/${p.slug}`}
                  aria-current={p.slug === slug ? "page" : undefined}
                  className="flex items-center gap-3 rounded-lg px-2 py-2 aria-[current=page]:bg-ground"
                >
                  <span className="h-5 w-5 shrink-0 rounded-md" style={{ background: p.brandColor || "var(--ground)" }} aria-hidden />
                  <span className="flex-1 truncate">{p.title}</span>
                  <span className="h-1.5 w-1.5 rounded-full bg-mode" data-lane={p.lane} aria-hidden />
                </Link>
              </li>
            ))}
          </ul>
        ) : null}

        <div className="mt-2 grid grid-cols-3 gap-1.5 border-t border-line pt-3">
          <Link href="/about" className="rounded-xl bg-ground px-2 py-2.5 text-center font-medium">About</Link>
          <Link href="/playground" className="rounded-xl bg-ground px-2 py-2.5 text-center font-medium">Playground</Link>
          <a href={`mailto:${email}`} className="rounded-xl bg-ink px-2 py-2.5 text-center font-medium text-on-ink">Say hi</a>
        </div>

        {/* AI chat */}
        <button
          type="button"
          onClick={() => {
            setOpen(false);
            chat.setOpen(true);
          }}
          className="mt-2 flex w-full items-center justify-between rounded-xl bg-ink px-3 py-2.5 font-medium text-on-ink"
        >
          <span>{chatLabelFor(pathname)}</span>
          <span className="text-[12px] opacity-70">AI chat</span>
        </button>

        {/* Light / dark lives here on phones (no floating button). */}
        <button
          type="button"
          onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
          className="mt-2 flex w-full items-center justify-between rounded-xl bg-ground px-3 py-2.5 font-medium"
        >
          <span>{theme === "dark" ? "Dark mode" : "Light mode"}</span>
          <span className="text-muted">Switch to {theme === "dark" ? "light" : "dark"}</span>
        </button>
      </div>
    </div>
  );
}
