import { SiteNav } from "@/components/nav";
import { SiteFooter } from "@/components/footer";
import { ProjectsGrid, type Project } from "@/components/projects-grid";
import { getProjects, getHome, projectCoverImageUrl, hasCaseStudy } from "@/lib/payload-queries";

export const revalidate = 60;

/* ------------------------------------------------------------------ */
/*  Fallback shown only until real projects exist in Sanity Studio.    */
/* ------------------------------------------------------------------ */
const placeholderProjects: Project[] = [
  {
    title: "Project One — [TODO]",
    year: "2025",
    category: "Product Design",
    description: "Placeholder — migrate from Framer once restructured.",
    placeholder: true,
  },
  {
    title: "Project Two — [TODO]",
    year: "2025",
    category: "AI Automation",
    description: "Placeholder — migrate from Framer once restructured.",
    placeholder: true,
  },
  {
    title: "Project Three — [TODO]",
    year: "2024",
    category: "Web",
    description: "Placeholder — migrate from Framer once restructured.",
    placeholder: true,
  },
  {
    title: "Project Four — [TODO]",
    year: "2024",
    category: "Product Design",
    description: "Placeholder — migrate from Framer once restructured.",
    placeholder: true,
  },
];
/* ------------------------------------------------------------------ */

export default async function ProjectsPage() {
  const [allProjects, home] = await Promise.all([getProjects(), getHome()]);

  // /projects is "the rest" — whatever's currently picked for Home's
  // Selected Works lives there instead, not duplicated here too.
  const selectedWorkIds = new Set((home.selectedWorks ?? []).map((p) => p.id));
  const payloadProjects = allProjects.filter((p) => !selectedWorkIds.has(p.id));

  // Three distinct states: CMS genuinely empty (show placeholders, same as
  // every other page), real projects exist but all of them are currently on
  // Home (a real empty state, not fake TODO cards), or the normal case.
  const cmsEmpty = allProjects.length === 0;
  const allCurrentlySelected = !cmsEmpty && payloadProjects.length === 0;

  const projects: Project[] = cmsEmpty
    ? placeholderProjects
    : payloadProjects.map((p) => ({
        title: p.title,
        year: p.year ?? "",
        category: p.category ?? "Uncategorized",
        description: p.description ?? "",
        liveUrl: p.liveUrl ?? undefined,
        coverImageUrl: projectCoverImageUrl(p),
        slug: p.slug ?? undefined,
        hasCaseStudy: hasCaseStudy(p),
      }));

  return (
    <div className="flex flex-1 flex-col bg-white">
      <SiteNav />

      <section className="px-6 py-16 sm:px-10 sm:py-20">
        <div className="mx-auto max-w-5xl">
          <h1 className="text-4xl font-medium text-zinc-900 sm:text-5xl">
            Projects
          </h1>
          <p className="mt-3 max-w-md text-sm text-zinc-500">
            {cmsEmpty
              ? "Case studies below are placeholders — real write-ups are being migrated and restructured from the Framer portfolio."
              : "The rest of the archive — see Home for the current Selected Works."}
          </p>

          <div className="mt-10">
            {allCurrentlySelected ? (
              <p className="text-[15px] leading-6 text-zinc-500">
                Every current project is featured in Selected Works on the homepage right
                now — check back soon for more.
              </p>
            ) : (
              <ProjectsGrid projects={projects} />
            )}
          </div>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}
