import { getPayload } from "payload";

import config from "@payload-config";
import type { Project } from "@/payload-types";

// Local API — runs directly against Postgres inside this Next.js process,
// no HTTP round-trip. Only usable from server components/route handlers.
async function getClient() {
  return getPayload({ config });
}

type MediaDoc = { url?: string | null } | number | null | undefined;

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
  description?: string | null;
  coverImage?: MediaDoc;
  liveUrl?: string | null;
  projectType?: string | null;
  timeline?: string | null;
  team?: { line: string }[] | null;
  tools?: { line: string }[] | null;
  whatIDid?: { line: string }[] | null;
  content?: Project["content"];
  featured?: boolean | null;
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

export async function getFeaturedProjects(): Promise<PayloadProject[]> {
  const payload = await getClient();
  const { docs } = await payload.find({
    collection: "projects",
    where: { featured: { equals: true } },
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

export type PayloadHome = {
  tagline?: string | null;
  bioPara1?: string | null;
  companies?: { name: string; url?: string | null }[] | null;
  marqueeImages?: { image?: MediaDoc }[] | null;
  marqueePlaceholderCount?: number | null;
  testimonials?: { quote: string; name: string; role?: string | null }[] | null;
};

export async function getHome(): Promise<PayloadHome> {
  const payload = await getClient();
  return (await payload.findGlobal({ slug: "home", depth: 1 })) as PayloadHome;
}

export function homeMarqueeImageUrls(home: PayloadHome): string[] {
  return (home.marqueeImages ?? [])
    .map((item) => mediaUrl(item.image))
    .filter((url): url is string => Boolean(url));
}

export type PayloadAbout = {
  heroBio?: string | null;
  currently?: string | null;
  stats?: { value: string; label: string }[] | null;
  photos?: { image?: MediaDoc }[] | null;
  photoPlaceholderCount?: number | null;
  storyParagraphs?: { paragraph: string }[] | null;
  closingParagraph?: string | null;
  experience?: { role: string; company: string; period?: string | null }[] | null;
  howIWork?: { title: string; description?: string | null }[] | null;
  skills?: { skill: string }[] | null;
  certifications?: { title: string; issuer?: string | null; date?: string | null }[] | null;
};

export async function getAbout(): Promise<PayloadAbout> {
  const payload = await getClient();
  return (await payload.findGlobal({ slug: "about", depth: 1 })) as PayloadAbout;
}

export function aboutPhotoUrls(about: PayloadAbout): string[] {
  return (about.photos ?? [])
    .map((item) => mediaUrl(item.image))
    .filter((url): url is string => Boolean(url));
}
