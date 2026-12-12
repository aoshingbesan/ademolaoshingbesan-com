import type { Metadata } from "next";
import { Suspense } from "react";

import { JsonLd } from "@/components/site/json-ld";
import { ProjectGrid, ProjectGridView } from "@/components/site/project-grid";
import { toCardData } from "@/lib/cards";
import { getProjects } from "@/lib/payload-queries";
import { personJsonLd } from "@/lib/seo";

export const metadata: Metadata = { alternates: { canonical: "/" } };

// Local API reads bypass fetch caching, so set the revalidation window
// explicitly: new Studio content shows up within a minute, no redeploy.
export const revalidate = 60;

export default async function HomePage() {
  const projects = await getProjects();
  const cards = projects.map(toCardData);

  // The server HTML carries the full, unfiltered grid; the client applies
  // ?lane= on top.
  return (
    <>
      <JsonLd data={personJsonLd()} />
      <Suspense fallback={<ProjectGridView projects={cards} lane="all" />}>
        <ProjectGrid projects={cards} />
      </Suspense>
    </>
  );
}
