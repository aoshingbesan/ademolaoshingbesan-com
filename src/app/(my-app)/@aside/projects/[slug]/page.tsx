import { notFound } from "next/navigation";

import { CaseToc } from "@/components/site/case-toc";
import { parseCaseView } from "@/components/site/case-views";
import { Characters } from "@/components/site/characters";
import { ArrowUpRight } from "@/components/site/icons";
import { NameBlock, SideBody, SideCard } from "@/components/site/identity";
import { caseChapters, caseShow, showTocItems, tocItems } from "@/lib/case-study";
import { LANE_LABEL } from "@/lib/lanes";
import { getProjectBySlug, projectLane } from "@/lib/payload-queries";

export const revalidate = 60;

export default async function CaseAside({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const { slug } = await params;
  const view = parseCaseView((await searchParams).view);
  const project = await getProjectBySlug(slug);
  if (!project) notFound();

  const lane = projectLane(project);
  // Three facts only. Role falls back to the Team line when Role is empty.
  const facts = [
    { label: "Timeline", value: project.timeline },
    { label: "Role", value: project.role || project.team?.map((t) => t.line).join(", ") },
    { label: "Tools", value: project.tools?.map((t) => t.line).join(", ") },
  ].filter((f): f is { label: string; value: string } => Boolean(f.value));
  const liveUrl = project.liveUrl
    ? /^https?:\/\//.test(project.liveUrl)
      ? project.liveUrl
      : `https://${project.liveUrl}`
    : null;
  // Up to 8 sections in "On this page".
  const toc = tocItems(caseChapters(project)).slice(0, 8);
  const showToc = showTocItems(caseShow(project)).slice(0, 8);

  return (
    <SideBody>
      <div data-lane={lane}>
        <NameBlock
          eyebrow={<span className="label text-mode">{LANE_LABEL[lane]}</span>}
          title={project.title.replace(" — [TODO]", "")}
          size={project.title.length > 28 ? "md" : "lg"}
          subtitle={
            project.client ? (
              // Dropped on short screens so the facts + 8 sections fit without scrolling.
              <span className="[@media(max-height:760px)_and_(min-width:961px)]:hidden">{project.client}</span>
            ) : undefined
          }
        />
      </div>
      <div className="max-[960px]:hidden">
        <Characters mode="watch" only={lane} />
      </div>
      <SideCard className="flex flex-col flex-[2.2_1_auto]! overflow-hidden! [@media(max-height:760px)_and_(min-width:961px)]:py-4! max-[960px]:hidden">
        {facts.length ? (
          <dl className="space-y-2.5">
            {facts.map((f) => (
              <div key={f.label} className="grid grid-cols-[80px_minmax(0,1fr)] gap-3">
                <dt className="label pt-px text-faint">{f.label}</dt>
                <dd>{f.value}</dd>
              </div>
            ))}
          </dl>
        ) : null}

        {/* Live site link, moved here from the case page. */}
        {liveUrl ? (
          <div className={`flex flex-wrap items-center gap-1.5 ${facts.length ? "mt-7 [@media(max-height:760px)_and_(min-width:961px)]:mt-3" : ""}`} data-lane={lane}>
            <a
              href={liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-9 items-center gap-2 rounded-full bg-mode px-4 text-[14px] [@media(max-height:760px)_and_(min-width:961px)]:h-8 font-medium text-on-mode transition-transform duration-300 ease-spring hover-fine:-translate-y-0.5"
            >
              View live site <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        ) : null}
        {!facts.length && !toc.length && !showToc.length ? (
          // Nothing filled in yet: say what the project is instead of
          // leaving an empty card.
          <div data-lane={lane}>
            <p className="label mb-2 text-faint">About this project</p>
            <p className="text-[15px] leading-6">
              {project.description || `A ${LANE_LABEL[lane].toLowerCase()} project. The full write-up is on its way.`}
            </p>
            {project.category ? (
              <p className="mt-4 inline-flex items-center gap-2 rounded-full bg-ground px-3 py-1.5">
                <span className="h-1.5 w-1.5 rounded-full bg-mode" aria-hidden />
                {project.category}
              </p>
            ) : null}
          </div>
        ) : null}
        {toc.length || showToc.length ? (
          <div className={facts.length ? "mt-8 [@media(max-height:760px)_and_(min-width:961px)]:mt-3" : ""} data-lane={lane}>
            {/* Chapters in Tell, designs in Show. */}
            {view === "show" && showToc.length ? (
              <CaseToc key="show" items={showToc} heading="Designs" />
            ) : (
              <CaseToc key="tell" items={toc} />
            )}
          </div>
        ) : null}

      </SideCard>
    </SideBody>
  );
}
