"use client";

import { useSearchParams } from "next/navigation";

import { ProjectCard, type ProjectCardData } from "@/components/site/project-card";
import { LANE_LABEL, parseLane, type LaneFilter } from "@/lib/lanes";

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
