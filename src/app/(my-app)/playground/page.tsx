import type { Metadata } from "next";
import { Suspense } from "react";

import { JustifiedGallery, JustifiedGalleryView, type GalleryItem } from "@/components/site/justified-gallery";
import { ScrollButtons } from "@/components/site/scroll-buttons";
import { getExperiments, getVisuals, mediaAspect, visualImageUrl } from "@/lib/payload-queries";
import { DESCRIPTIONS } from "@/lib/seo";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "Playground",
  description: DESCRIPTIONS.playground,
  alternates: { canonical: "/playground" },
};

export default async function PlaygroundPage() {
  const [experiments, visuals] = await Promise.all([getExperiments(), getVisuals()]);

  // Interleave the two kinds so "All" reads as one mixed wall.
  const exp: GalleryItem[] = experiments.map((e) => ({
    key: `e-${e.id}`,
    kind: "experiment",
    title: e.title.replace(" — [TODO]", ""),
    description: e.description,
    color: e.color,
    aspect: 4 / 3,
  }));
  const vis: GalleryItem[] = visuals.map((v) => ({
    key: `v-${v.id}`,
    kind: "visual",
    title: v.title,
    imageUrl: visualImageUrl(v),
    aspect: mediaAspect(v.image),
  }));
  const items: GalleryItem[] = [];
  for (let i = 0; i < Math.max(exp.length, vis.length); i++) {
    if (vis[i]) items.push(vis[i]);
    if (exp[i]) items.push(exp[i]);
  }

  return (
    <>
      <Suspense fallback={<JustifiedGalleryView items={items} filter="all" />}>
        <JustifiedGallery items={items} />
      </Suspense>
      <ScrollButtons />
    </>
  );
}
