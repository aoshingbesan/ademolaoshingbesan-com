"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";

import { ProjectCard, type ProjectCardData } from "@/components/site/project-card";
import { LANE_LABEL, laneHref, parseLane, type LaneFilter } from "@/lib/lanes";

// Two explicit columns filled alternately, so the order set in Payload is
// the order people read them (CSS masonry would reshuffle). Collapses to
// one column on narrow screens and in the 961–1180px squeeze where the
// side column leaves too little room. The lane filter is the `?lane=`
// search param, so it's a real link: shareable and back-button friendly.

export function ProjectGrid({ projects }: { projects: ProjectCardData[] }) {
  const lane = parseLane(useSearchParams().get("lane"));
  return <ProjectGridView projects={projects} lane={lane} />;
}

export function ProjectGridView({ projects, lane }: { projects: ProjectCardData[]; lane: LaneFilter }) {
  const shown = lane === "all" ? projects : projects.filter((p) => p.lane === lane);
  const columns: ProjectCardData[][] = [[], []];
  shown.forEach((p, i) => columns[i % 2].push(p));

  return (
    <section aria-labelledby="work-heading" data-lane={lane === "all" ? undefined : lane}>
      <div className="mb-5 flex items-baseline justify-between gap-4 min-[961px]:pr-12">
        <h2 id="work-heading" className="font-medium text-mode transition-colors">
          {lane === "all" ? "All work" : `${LANE_LABEL[lane]} work`}
        </h2>
        <p className="label tabular text-faint" aria-live="polite">
          {shown.length} {shown.length === 1 ? "project" : "projects"}
        </p>
      </div>

      <LaneSwitch projects={projects} lane={lane} />

      {shown.length ? (
        // One DOM for both layouts: in single-column mode the two columns
        // become display:contents and each card's CSS order restores list order.
        <div
          key={lane}
          className="anim-enter flex flex-col gap-6 min-[601px]:max-[960px]:flex-row min-[1181px]:flex-row"
        >
          {columns.map((col, ci) => (
            <div
              key={ci}
              className="contents min-w-0 flex-1 flex-col gap-6 min-[601px]:max-[960px]:flex min-[1181px]:flex"
            >
              {col.map((p) => (
                <ProjectCard key={p.key} project={p} index={shown.indexOf(p)} />
              ))}
            </div>
          ))}
        </div>
      ) : (
        <p className="rounded-2xl bg-ground px-5 py-10 text-center text-muted">
          Nothing on this side yet. Projects show up here once they&rsquo;re given a lane in Payload.
        </p>
      )}
    </section>
  );
}

// Phones only (desktop has the lane tabs at the top of the left column):
// a slim segmented switch above the work. A highlight slides to the choice.
const LANES: LaneFilter[] = ["all", "design", "engineering"];

function LaneSwitch({ projects, lane }: { projects: ProjectCardData[]; lane: LaneFilter }) {
  const count = (key: LaneFilter) => (key === "all" ? projects.length : projects.filter((p) => p.lane === key).length);
  return (
    <nav aria-label="Filter work" className="relative mb-5 grid grid-cols-3 rounded-full bg-ground p-1 min-[961px]:hidden">
      <span
        className="absolute bottom-1 left-1 top-1 w-[calc((100%-8px)/3)] rounded-full bg-surface shadow-[0_2px_8px_-3px_rgb(0_0_0/0.25)] transition-transform duration-400 ease-spring"
        style={{ transform: `translateX(${LANES.indexOf(lane) * 100}%)` }}
        aria-hidden
      />
      {LANES.map((key) => (
        <Link
          key={key}
          href={laneHref(key)}
          scroll={false}
          data-lane={key === "all" ? undefined : key}
          aria-current={lane === key ? "page" : undefined}
          className={`relative flex h-10 items-center justify-center gap-1.5 rounded-full text-[14px] font-medium transition-colors ${lane === key ? "text-ink" : "text-muted"}`}
        >
          {key !== "all" ? <span className="h-1.5 w-1.5 rounded-full bg-mode" aria-hidden /> : null}
          {key === "all" ? "All" : LANE_LABEL[key]}
          <span className="tabular text-[11px] text-faint">{count(key)}</span>
        </Link>
      ))}
    </nav>
  );
}
