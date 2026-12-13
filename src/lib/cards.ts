import type { CardCursor, ProjectCardData } from "@/components/site/project-card";
import {
  hasCaseStudy,
  projectCoverImageUrl,
  projectCoverVideoUrl,
  projectHref,
  projectLane,
  type PayloadProject,
} from "@/lib/payload-queries";

const ASPECTS = new Set(["3/2", "4/3", "5/4", "1/1", "4/5", "16/10"]);

// Gallery rhythm used while a project's Cover shape is left at the default
// (4/3): taller/shorter in one column, shorter/taller in the other, so the two
// columns stagger like a gallery instead of lining up row by row.
const RHYTHM = ["5/4", "3/2", "3/2", "5/4", "1/1", "16/10"];

// What the hover cursor on a card says, from what the project actually is.
function cursorFor(project: PayloadProject, href: string | null): CardCursor {
  if (project.wip) {
    return hasCaseStudy(project)
      ? { kind: "writing", label: "Still writing" }
      : { kind: "soon", label: "Coming soon" };
  }
  if (!href) return { kind: "soon", label: "Coming soon" };
  if (href.startsWith("/")) {
    return { kind: "case", label: hasCaseStudy(project) ? "Read case study" : "View project" };
  }
  // A custom card label (e.g. "View on Dribbble") wins, except the generic
  // "View live site", which reads as "View website" here.
  const custom = project.ctaLabel?.trim();
  return { kind: "site", label: custom && !/live site|website/i.test(custom) ? custom : "View website" };
}

// Server-side: turn a Payload project into the plain, serialisable shape the
// client card needs.
export function toCardData(project: PayloadProject, index = 0): ProjectCardData {
  const href = projectHref(project);
  return {
    key: String(project.id),
    slug: project.slug,
    title: project.title.replace(" — [TODO]", ""),
    role: project.role ?? project.stage ?? null,
    oneLiner: project.description,
    year: project.year,
    lane: projectLane(project),
    brandColor: project.brandColor,
    imageUrl: projectCoverImageUrl(project),
    videoUrl: projectCoverVideoUrl(project),
    aspect:
      project.coverAspect && project.coverAspect !== "4/3" && ASPECTS.has(project.coverAspect)
        ? project.coverAspect
        : RHYTHM[index % RHYTHM.length],
    href,
    external: Boolean(href && /^https?:\/\//.test(href)),
    wip: Boolean(project.wip),
    cursor: cursorFor(project, href),
  };
}
