import { getPayload } from "payload";

import config from "@payload-config";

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
  year?: string | null;
  category?: string | null;
  description?: string | null;
  coverImage?: MediaDoc;
  liveUrl?: string | null;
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
