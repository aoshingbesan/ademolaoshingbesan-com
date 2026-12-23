import type { MetadataRoute } from "next";

import { getProjects } from "@/lib/payload-queries";
import { SITE_URL } from "@/lib/seo";

// /sitemap.xml: the main pages plus every case study from Payload.
export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  let projects: { slug?: string | null; updatedAt?: string }[] = [];
  try {
    projects = (await getProjects()) as typeof projects;
  } catch {
    // Without the database, still list the main pages.
  }
  const pages: MetadataRoute.Sitemap = [
    { url: `${SITE_URL}/`, changeFrequency: "weekly", priority: 1 },
    { url: `${SITE_URL}/about`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE_URL}/resume`, changeFrequency: "monthly", priority: 0.7 },
    { url: `${SITE_URL}/playground`, changeFrequency: "monthly", priority: 0.6 },
  ];
  return [
    ...pages,
    ...projects
      .filter((p) => p.slug)
      .map((p) => ({
        url: `${SITE_URL}/projects/${p.slug}`,
        lastModified: p.updatedAt ? new Date(p.updatedAt) : undefined,
        changeFrequency: "monthly" as const,
        priority: 0.8,
      })),
  ];
}
