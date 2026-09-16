import { client } from "@/sanity/lib/client";
import { urlForImage } from "@/sanity/lib/image";

// Revalidate every 60s — content changes in Studio show up on the live site
// without needing a redeploy, but we're not hitting the API on every request.
const FETCH_OPTIONS = { next: { revalidate: 60 } };

type SanityImage = { asset?: { _ref: string } } | null | undefined;

function imageUrl(image: SanityImage, width: number) {
  if (!image?.asset) return undefined;
  return urlForImage(image).width(width).auto("format").url();
}

export type SanityProject = {
  _id: string;
  title: string;
  year?: string;
  category?: string;
  description?: string;
  coverImage?: SanityImage;
  liveUrl?: string;
  featured?: boolean;
};

export async function getProjects(): Promise<SanityProject[]> {
  return client.fetch(
    `*[_type == "project"] | order(order asc, _createdAt asc)`,
    {},
    FETCH_OPTIONS,
  );
}

export async function getFeaturedProjects(): Promise<SanityProject[]> {
  return client.fetch(
    `*[_type == "project" && featured == true] | order(order asc, _createdAt asc)`,
    {},
    FETCH_OPTIONS,
  );
}

export function projectCoverImageUrl(project: SanityProject, width = 900) {
  return imageUrl(project.coverImage, width);
}

export type SanityExperiment = {
  _id: string;
  title: string;
  description?: string;
  color?: string;
};

export async function getExperiments(): Promise<SanityExperiment[]> {
  return client.fetch(
    `*[_type == "experiment"] | order(order asc, _createdAt asc)`,
    {},
    FETCH_OPTIONS,
  );
}

export type SanityVisual = {
  _id: string;
  title: string;
  image?: SanityImage;
};

export async function getVisuals(): Promise<SanityVisual[]> {
  return client.fetch(
    `*[_type == "visual"] | order(order asc, _createdAt asc)`,
    {},
    FETCH_OPTIONS,
  );
}

export function visualImageUrl(visual: SanityVisual, width = 900) {
  return imageUrl(visual.image, width);
}
