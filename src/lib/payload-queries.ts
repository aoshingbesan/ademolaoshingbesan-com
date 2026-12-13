import { getPayload } from "payload";

import config from "@payload-config";
import type { Project } from "@/payload-types";
import { resolveLane, type Lane } from "@/lib/lanes";

// Local API — runs directly against Postgres inside this Next.js process,
// no HTTP round-trip. Only usable from server components/route handlers.
async function getClient() {
  return getPayload({ config });
}

type MediaDoc =
  | {
      url?: string | null;
      alt?: string | null;
      mimeType?: string | null;
      width?: number | null;
      height?: number | null;
    }
  | number
  | null
  | undefined;

function mediaUrl(media: MediaDoc): string | undefined {
  if (media && typeof media === "object" && media.url) return media.url;
  return undefined;
}

export type PayloadProject = {
  id: string | number;
  title: string;
  slug?: string | null;
  year?: string | null;
  category?: string | null;
  // Redesign fields (Dec 2026) — see REFERENCE_ANALYSIS.md §10.
  lane?: Lane | null;
  role?: string | null;
  brandColor?: string | null;
  coverVideo?: MediaDoc;
  coverAspect?: string | null;
  wip?: boolean | null;
  tldr?: string | null;
  stats?: { value: string; label: string }[] | null;
  // Selected Works card fields (Home page).
  client?: string | null;
  stage?: string | null;
  statValue?: string | null;
  statLabel?: string | null;
  // Up to 3 tag pills on the Selected Works card — separate from `tools`,
  // which is used on the case study page's meta row instead.
  tags?: { tag: string }[] | null;
  description?: string | null;
  coverImage?: MediaDoc;
  liveUrl?: string | null;
  // Manual override for the project card's CTA (Home + Work archive) — both
  // must be set together, or neither applies. See projectCardCta() below.
  ctaLabel?: string | null;
  ctaUrl?: string | null;
  projectType?: string | null;
  timeline?: string | null;
  team?: { line: string }[] | null;
  tools?: { line: string }[] | null;
  whatIDid?: { line: string }[] | null;
  content?: Project["content"];
};

export async function getProjects(): Promise<PayloadProject[]> {
  const payload = await getClient();
  const { docs } = await payload.find({
    collection: "projects",
    sort: "order",
    depth: 1,
    limit: 100,
  });
  return docs as PayloadProject[];
}

export async function getProjectBySlug(slug: string): Promise<PayloadProject | null> {
  const payload = await getClient();
  const { docs } = await payload.find({
    collection: "projects",
    where: { slug: { equals: slug } },
    depth: 1,
    limit: 1,
  });
  return (docs[0] as PayloadProject) ?? null;
}

export function projectLane(project: Pick<PayloadProject, "lane" | "category" | "title">): Lane {
  return resolveLane(project.lane, project.category, project.title);
}

export function projectCoverVideoUrl(project: PayloadProject): string | undefined {
  const media = project.coverVideo;
  if (media && typeof media === "object" && media.url && media.mimeType?.startsWith("video/")) {
    return media.url;
  }
  return undefined;
}

export function projectStats(project: PayloadProject): { value: string; label: string }[] {
  if (project.stats?.length) return project.stats.slice(0, 3);
  if (project.statValue && project.statLabel) {
    return [{ value: project.statValue, label: project.statLabel }];
  }
  return [];
}

export function projectHref(project: PayloadProject): string | null {
  if (project.wip) return null;
  if (project.slug && hasCaseStudy(project)) return `/projects/${project.slug}`;
  const cta = projectCardCta(project);
  return cta?.href ?? (project.slug ? `/projects/${project.slug}` : null);
}

// The lightweight list the persistent nav needs for counts and "Next project".
export type ProjectSummary = {
  slug: string;
  title: string;
  lane: Lane;
  brandColor?: string | null;
};

export async function getProjectSummaries(): Promise<ProjectSummary[]> {
  const payload = await getClient();
  const { docs } = await payload.find({
    collection: "projects",
    sort: "order",
    depth: 0,
    limit: 100,
    select: { title: true, slug: true, lane: true, category: true, brandColor: true },
  });
  return docs
    .filter((d) => d.slug)
    .map((d) => ({
      slug: d.slug as string,
      title: d.title,
      lane: resolveLane(d.lane, d.category, d.title),
      brandColor: d.brandColor,
    }));
}

export type AdjacentProject = { title: string; slug: string };

// Previous/next in the same `order` sequence used everywhere else on the
// site — so "next project" matches the order they appear in on /projects.
export async function getAdjacentProjects(currentId: string | number): Promise<{
  previous: AdjacentProject | null;
  next: AdjacentProject | null;
}> {
  const payload = await getClient();
  const { docs } = await payload.find({
    collection: "projects",
    sort: "order",
    limit: 100,
    depth: 0,
  });
  const withSlug = docs.filter((d) => d.slug) as (PayloadProject & { slug: string })[];
  const index = withSlug.findIndex((d) => d.id === currentId);
  if (index === -1) return { previous: null, next: null };

  const previous = index > 0 ? withSlug[index - 1] : null;
  const next = index < withSlug.length - 1 ? withSlug[index + 1] : null;
  return {
    previous: previous ? { title: previous.title, slug: previous.slug } : null,
    next: next ? { title: next.title, slug: next.slug } : null,
  };
}

export function hasCaseStudy(project: PayloadProject): boolean {
  return Boolean(project.content && project.content.length > 0);
}

export function mediaImageUrl(media: MediaDoc): string | undefined {
  return mediaUrl(media);
}

// Second arg kept for call-site parity with the old Sanity helper (which used
// it to request a resized image) — Payload/Blob URLs aren't resized on the
// fly, so it's currently unused.
export function projectCoverImageUrl(
  project: PayloadProject,
  _width?: number,
): string | undefined {
  return mediaUrl(project.coverImage);
}

function normalizeUrl(url: string): string {
  return /^https?:\/\//i.test(url) ? url : `https://${url}`;
}

export type ProjectCardCta = { label: string; href: string; external: boolean };

// Same card (and same CTA logic) is used on Home's Selected Work and the
// Work archive — not every project has a written case study, some are just
// a live site, so this picks a sensible default and lets a project override
// both the label and the link directly in Studio when neither default fits
// (e.g. "View on Dribbble", a client's own site, etc.).
export function projectCardCta(project: PayloadProject): ProjectCardCta | null {
  if (project.ctaLabel && project.ctaUrl) {
    return {
      label: project.ctaLabel,
      href: normalizeUrl(project.ctaUrl),
      external: !project.ctaUrl.startsWith("/"),
    };
  }
  if (hasCaseStudy(project) && project.slug) {
    return { label: "Read case study", href: `/projects/${project.slug}`, external: false };
  }
  if (project.liveUrl) {
    return { label: "View live site", href: normalizeUrl(project.liveUrl), external: true };
  }
  return null;
}

export type PayloadExperiment = {
  id: string | number;
  title: string;
  description?: string | null;
  color?: string | null;
};

export async function getExperiments(): Promise<PayloadExperiment[]> {
  const payload = await getClient();
  const { docs } = await payload.find({
    collection: "experiments",
    sort: "order",
    limit: 100,
  });
  return docs as PayloadExperiment[];
}

export type PayloadVisual = {
  id: string | number;
  title: string;
  image?: MediaDoc;
};

export async function getVisuals(): Promise<PayloadVisual[]> {
  const payload = await getClient();
  const { docs } = await payload.find({
    collection: "visuals",
    sort: "order",
    depth: 1,
    limit: 100,
  });
  return docs as PayloadVisual[];
}

export function visualImageUrl(visual: PayloadVisual): string | undefined {
  return mediaUrl(visual.image);
}

export function mediaAspect(media: MediaDoc, fallback = 4 / 3): number {
  if (media && typeof media === "object" && media.width && media.height) {
    return media.width / media.height;
  }
  return fallback;
}

export type PayloadHome = {
  // Minimal hero (current design): name-row role, status badge, bold intro
  // line. See src/app/(my-app)/page.tsx.
  role?: string | null;
  availability?: string | null;
  introBold?: string | null;
  bioPara1?: string | null;
  // Small clickable icon row inline with the hero's opening line — things
  // shipped, each linking out. `icon` resolves via depth:2 on getHome().
  shippedWork?: { label: string; url?: string | null; icon?: MediaDoc }[] | null;
  // Curated picks (max 4, enforced in the Home global's own validation) that
  // reference real Project docs — same case study, same /projects/<slug>
  // page. depth: 2 on getHome() below is what resolves these to full
  // project objects (with coverImage populated) instead of bare ids.
  selectedWorks?: PayloadProject[] | null;
  // Small list near the bottom of Home — things built outside client/case-
  // study work. Each row links out.
  alsoBuilding?: { title: string; description: string; url?: string | null }[] | null;
  // Not currently rendered anywhere (Testimonials section was removed from
  // Home) — kept so the quotes aren't lost if it comes back.
  testimonials?: { quote: string; name: string; role?: string | null }[] | null;
};

export async function getHome(): Promise<PayloadHome> {
  const payload = await getClient();
  return (await payload.findGlobal({ slug: "home", depth: 2 })) as PayloadHome;
}

export type ShippedWorkIcon = { label: string; url?: string | null; iconUrl?: string };

export function homeShippedWork(home: PayloadHome): ShippedWorkIcon[] {
  return (home.shippedWork ?? []).map((item) => ({
    label: item.label,
    url: item.url,
    iconUrl: mediaUrl(item.icon),
  }));
}

export type PayloadAbout = {
  heroBio?: string | null;
  currently?: string | null;
  stats?: { value: string; label: string }[] | null;
  photos?: { image?: MediaDoc }[] | null;
  photoPlaceholderCount?: number | null;
  storyParagraphs?: { paragraph: string }[] | null;
  closingParagraph?: string | null;
  experience?:
    | {
        role: string;
        company: string;
        period?: string | null;
        lane?: "design" | "engineering" | "both" | null;
      }[]
    | null;
  education?:
    | { degree: string; institution: string; period?: string | null; grade?: string | null }[]
    | null;
  howIWork?: { title: string; description?: string | null }[] | null;
  skills?: { skill: string; lane?: "design" | "engineering" | "both" | null }[] | null;
  certifications?: { title: string; issuer?: string | null; date?: string | null }[] | null;
};

export async function getAbout(): Promise<PayloadAbout> {
  const payload = await getClient();
  return (await payload.findGlobal({ slug: "about", depth: 1 })) as PayloadAbout;
}

// The detailed résumé (/resume). Null if the global has no content yet, or
// its tables don't exist on this database (migration not run), so the page
// can fall back to a short résumé built from About.
export type PayloadResume = import("@/payload-types").Resume;

export async function getResume(): Promise<PayloadResume | null> {
  try {
    const payload = await getClient();
    const doc = (await payload.findGlobal({ slug: "resume", depth: 0 })) as PayloadResume;
    return doc.experience?.length || doc.education?.length ? doc : null;
  } catch {
    return null;
  }
}

export function aboutPhotoUrls(about: PayloadAbout): string[] {
  return (about.photos ?? [])
    .map((item) => mediaUrl(item.image))
    .filter((url): url is string => Boolean(url));
}
