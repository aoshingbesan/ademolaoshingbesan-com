"use client";

import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { useEffect, useLayoutEffect, useRef, useState, useSyncExternalStore } from "react";

import { MiniHead } from "@/components/site/characters";
import { ArrowLeft, ArrowUpRight } from "@/components/site/icons";
import { Pending } from "@/components/site/pending";
import { LANE_LABEL, laneHref, parseLane, type Lane, type LaneFilter } from "@/lib/lanes";
import type { ProjectSummary } from "@/lib/payload-queries";

// The persistent nav at the top of the identity column. Lives in the layout,
// so it never remounts. On Home it's a segmented control (All · Design ·
// Engineering, with counts). Anywhere else the one wide pill splits, like a
// droplet dividing (SVG goo filter), into Back + a forward link.
// See REFERENCE_ANALYSIS.md §5.3.

const LAST_LANE_KEY = "ao:lastLane";

export type View = "home" | "about" | "playground" | "case" | "other";

export function viewFor(pathname: string): View {
  if (pathname === "/") return "home";
  if (pathname.startsWith("/about")) return "about";
  if (pathname.startsWith("/playground")) return "playground";
  if (pathname.startsWith("/projects/")) return "case";
  return "other";
}

// The lane you were last browsing on Home, so "Back to Design work" knows
// where to go. Kept in sessionStorage and read as an external store.
const LANE_EVENT = "ao:lane";
function subscribeLane(cb: () => void) {
  window.addEventListener(LANE_EVENT, cb);
  window.addEventListener("storage", cb);
  return () => {
    window.removeEventListener(LANE_EVENT, cb);
    window.removeEventListener("storage", cb);
  };
}

export function useLastLane(view: View, lane: LaneFilter): LaneFilter {
  useEffect(() => {
    if (view !== "home") return;
    sessionStorage.setItem(LAST_LANE_KEY, lane);
    window.dispatchEvent(new Event(LANE_EVENT));
  }, [view, lane]);
  const stored = useSyncExternalStore(
    subscribeLane,
    () => parseLane(sessionStorage.getItem(LAST_LANE_KEY)),
    () => "all" as LaneFilter,
  );
  return view === "home" ? lane : stored;
}

export function forwardLink(view: View, pathname: string, projects: ProjectSummary[], lastLane: LaneFilter) {
  if (view === "about") return { href: "/playground", label: "Playground" };
  if (view === "case") {
    const slug = pathname.split("/")[2];
    const current = projects.find((p) => p.slug === slug);
    // "Next" stays inside the lane you're browsing (or the project's own lane).
    const lane: Lane | undefined = lastLane !== "all" ? lastLane : current?.lane;
    const pool = lane ? projects.filter((p) => p.lane === lane) : projects;
    const list = pool.length > 1 ? pool : projects;
    const i = list.findIndex((p) => p.slug === slug);
    const next = list[(i + 1) % list.length];
    if (next && next.slug !== slug) return { href: `/projects/${next.slug}`, label: "Next project" };
    return { href: "/about", label: "About me" };
  }
  return { href: "/about", label: "About me" };
}

export function SideNav({ projects }: { projects: ProjectSummary[] }) {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const view = viewFor(pathname);
  const lane = view === "home" ? parseLane(searchParams.get("lane")) : "all";
  const lastLane = useLastLane(view, lane);
  const home = view === "home";

  const counts: Record<LaneFilter, number> = {
    all: projects.length,
    design: projects.filter((p) => p.lane === "design").length,
    engineering: projects.filter((p) => p.lane === "engineering").length,
  };

  const back = {
    href: laneHref(lastLane),
    label: lastLane === "all" ? "All work" : `${LANE_LABEL[lastLane]} work`,
  };
  const forward = forwardLink(view, pathname, projects, lastLane);

  // Measure everything the blobs and indicator need to line up with.
  const wrapRef = useRef<HTMLDivElement>(null);
  const backRef = useRef<HTMLAnchorElement>(null);
  const fwdRef = useRef<HTMLAnchorElement>(null);
  const tabRefs = useRef<Record<string, HTMLAnchorElement | null>>({});
  const [m, setM] = useState({ w: 0, back: 0, fwd: 0, indL: 0, indW: 0 });

  useLayoutEffect(() => {
    function measure() {
      const active = tabRefs.current[lane];
      setM({
        w: wrapRef.current?.offsetWidth ?? 0,
        back: backRef.current?.offsetWidth ?? 0,
        fwd: fwdRef.current?.offsetWidth ?? 0,
        indL: active?.offsetLeft ?? 0,
        indW: active?.offsetWidth ?? 0,
      });
    }
    measure();
    const ro = new ResizeObserver(measure);
    if (wrapRef.current) ro.observe(wrapRef.current);
    if (backRef.current) ro.observe(backRef.current);
    if (fwdRef.current) ro.observe(fwdRef.current);
    return () => ro.disconnect();
  }, [lane, back.label, forward.label]);

  // Before hydration nothing is measured yet: show the plain wide pill.
  const blobA = home || !m.back ? { left: 0, width: m.w || "100%" } : { left: 0, width: m.back };
  const blobB = home
    ? { left: m.w / 2 - 40, width: 80, scale: 0.7 }
    : { left: m.w - m.fwd, width: m.fwd, scale: 1 };

  function onTabKey(e: React.KeyboardEvent) {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    const order: LaneFilter[] = ["all", "design", "engineering"];
    const i = order.findIndex((k) => tabRefs.current[k] === document.activeElement);
    if (i < 0) return;
    e.preventDefault();
    const next = order[(i + (e.key === "ArrowRight" ? 1 : order.length - 1)) % order.length];
    tabRefs.current[next]?.focus();
  }

  return (
    <nav aria-label="Primary" className="lnav anim-nav" ref={wrapRef} data-home={home}>
      <svg width="0" height="0" className="absolute" aria-hidden>
        <filter id="lnav-goo">
          <feGaussianBlur in="SourceGraphic" stdDeviation="6" result="blur" />
          <feColorMatrix in="blur" mode="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 22 -10" result="goo" />
          <feComposite in="SourceGraphic" in2="goo" operator="atop" />
        </filter>
      </svg>

      <div className="lnav-blobs" aria-hidden>
        <span className="lnav-blob" style={{ left: blobA.left, width: blobA.width }} />
        <span
          className="lnav-blob"
          style={{ left: blobB.left, width: blobB.width, transform: `scale(${blobB.scale})` }}
        />
      </div>

      {/* Home: lane tabs */}
      <div className="lnav-tabs" aria-hidden={!home} onKeyDown={onTabKey}>
        <span
          className="lnav-indicator"
          data-lane={lane === "all" ? undefined : lane}
          style={{ transform: `translateX(${m.indL}px)`, width: m.indW }}
          aria-hidden
        />
        {(["all", "design", "engineering"] as LaneFilter[]).map((key) => {
          const current = home && lane === key;
          return (
            <Link
              key={key}
              ref={(el) => {
                tabRefs.current[key] = el;
              }}
              href={laneHref(key)}
              scroll={false}
              tabIndex={home ? 0 : -1}
              aria-current={current ? "page" : undefined}
              className="lnav-tab"
              data-active={current}
              data-lane={key === "all" ? undefined : key}
            >
              {key === "all" ? (
                <span className="lnav-heads" aria-hidden>
                  <MiniHead lane="design" />
                  <MiniHead lane="engineering" />
                </span>
              ) : (
                <MiniHead lane={key} />
              )}
              {key === "all" ? "All" : LANE_LABEL[key]}
              <span className="lnav-count tabular">{counts[key]}</span>
              <Pending />
            </Link>
          );
        })}
      </div>

      {/* Away: Back + forward pills */}
      <div className="lnav-pills" aria-hidden={home}>
        <Link ref={backRef} href={back.href} scroll={false} tabIndex={home ? -1 : 0} className="lnav-pill label group">
          <ArrowLeft className="h-3.5 w-3.5 transition-transform group-hover-fine:-translate-x-[3px]" />
          Back to {back.label}
          <Pending />
        </Link>
        <Link
          ref={fwdRef}
          href={forward.href}
          tabIndex={home ? -1 : 0}
          className="lnav-pill label group"
          style={{ left: m.w - m.fwd }}
        >
          {forward.label}
          <Pending />
          <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover-fine:translate-x-[2px] group-hover-fine:-translate-y-[2px]" />
        </Link>
      </div>
    </nav>
  );
}
