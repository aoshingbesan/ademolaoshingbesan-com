import type { ReactNode } from "react";
import { notFound } from "next/navigation";
import { RichText } from "@payloadcms/richtext-lexical/react";

import { SiteNav } from "@/components/nav";
import { SiteFooter } from "@/components/footer";
import { CaseStudyToc } from "@/components/case-study-toc";
import {
  getProjectBySlug,
  getAdjacentProjects,
  projectCoverImageUrl,
  mediaImageUrl,
  hasCaseStudy,
} from "@/lib/payload-queries";

export const revalidate = 60;

function slugify(value: string) {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function ArrowUpRight({ className = "h-3.5 w-3.5" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden
    >
      <path d="M7 17 17 7" />
      <path d="M8 7h9v9" />
    </svg>
  );
}

function Arrow({ direction, className = "h-4 w-4" }: { direction: "left" | "right"; className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden
    >
      {direction === "left" ? <path d="M19 12H5M12 19l-7-7 7-7" /> : <path d="M5 12h14M12 5l7 7-7 7" />}
    </svg>
  );
}

function MetaColumn({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div>
      <p className="text-xs font-medium uppercase tracking-wide text-zinc-400">{label}</p>
      <div className="mt-1.5 text-sm text-zinc-700">{children}</div>
    </div>
  );
}

export default async function ProjectCaseStudyPage({
  params,
}: PageProps<"/projects/[slug]">) {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);

  if (!project) notFound();

  const { previous, next } = await getAdjacentProjects(project.id);

  const coverImageUrl = projectCoverImageUrl(project);
  const team = project.team ?? [];
  const tools = project.tools ?? [];
  const whatIDid = project.whatIDid ?? [];
  const content = project.content ?? [];
  const hasMeta =
    project.projectType || project.timeline || team.length > 0 || tools.length > 0;

  // Anchor ids for each Text Section's eyebrow, deduped in case two blocks
  // share a label — feeds both the section id and the scroll-spy TOC below.
  const seenSlugs = new Map<string, number>();
  const sectionIds = content.map((block) => {
    if (block.blockType !== "textSection" || !block.eyebrow) return undefined;
    const base = slugify(block.eyebrow);
    const count = seenSlugs.get(base) ?? 0;
    seenSlugs.set(base, count + 1);
    return count === 0 ? base : `${base}-${count}`;
  });
  const tocItems: { id: string; label: string }[] = [];
  content.forEach((block, i) => {
    const id = sectionIds[i];
    if (block.blockType === "textSection" && block.eyebrow && id) {
      tocItems.push({ id, label: block.eyebrow });
    }
  });

  return (
    <div className="flex flex-1 flex-col bg-white">
      <SiteNav />

      {/* ============================================================ */}
      {/* 1. TOP — cover, title, description, meta                      */}
      {/* ============================================================ */}
      <section className="px-6 py-16 sm:px-10 sm:py-20">
        <div className="mx-auto max-w-3xl">
          <a
            href="/projects"
            className="text-sm font-medium text-zinc-500 underline decoration-zinc-300 underline-offset-4 transition-colors hover:text-zinc-900 hover:decoration-zinc-900"
          >
            ← Projects
          </a>

          {coverImageUrl ? (
            <div className="mt-8 overflow-hidden rounded-[28px] bg-zinc-50">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={coverImageUrl}
                alt={project.title}
                className="w-full object-cover"
              />
            </div>
          ) : null}

          <h1 className="mt-8 text-4xl font-medium text-zinc-900 sm:text-5xl">
            {project.title}
          </h1>

          {project.description ? (
            <p className="mt-4 max-w-2xl text-lg leading-8 text-zinc-500">
              {project.description}
            </p>
          ) : null}

          {project.liveUrl ? (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-zinc-900 hover:opacity-70"
            >
              View Live Site
              <ArrowUpRight />
            </a>
          ) : null}

          {hasMeta ? (
            <div className="mt-10 grid grid-cols-2 gap-x-6 gap-y-8 border-t border-zinc-100 pt-8 sm:grid-cols-4">
              {project.projectType ? (
                <MetaColumn label="Project Type">{project.projectType}</MetaColumn>
              ) : null}
              {project.timeline ? (
                <MetaColumn label="Timeline">{project.timeline}</MetaColumn>
              ) : null}
              {team.length > 0 ? (
                <MetaColumn label="Team">
                  {team.map((t, i) => (
                    <p key={i}>{t.line}</p>
                  ))}
                </MetaColumn>
              ) : null}
              {tools.length > 0 ? (
                <MetaColumn label="Tools">
                  {tools.map((t, i) => (
                    <p key={i}>{t.line}</p>
                  ))}
                </MetaColumn>
              ) : null}
            </div>
          ) : null}

          {whatIDid.length > 0 ? (
            <div className="mt-16">
              <h2 className="text-2xl font-medium text-zinc-900">What I Did</h2>
              <ul className="mt-5 space-y-2.5">
                {whatIDid.map((item, i) => (
                  <li key={i} className="flex gap-3 text-[15px] leading-6 text-zinc-500">
                    <span className="mt-2.5 h-1 w-1 shrink-0 rounded-full bg-zinc-300" />
                    {item.line}
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
        </div>
      </section>

      {/* ============================================================ */}
      {/* 2. CASE STUDY CONTENT — the blocks, with the sticky TOC        */}
      {/*    scoped to just this section (see the grid below)           */}
      {/* ============================================================ */}
      <section className="border-t border-zinc-100 px-6 py-16 sm:px-10 sm:py-20">
        {content.length > 0 ? (
          <div className="mx-auto grid max-w-3xl grid-cols-1 gap-y-16 xl:max-w-none xl:grid-cols-[minmax(0,1fr)_48rem_minmax(0,1fr)] xl:gap-x-10">
            <div className="hidden xl:block">
              <CaseStudyToc items={tocItems} />
            </div>

            <div className="space-y-16">
              {content.map((block, i) => {
                if (block.blockType === "textSection") {
                  return (
                    <div key={i} id={sectionIds[i]} className="scroll-mt-24">
                      {block.eyebrow ? (
                        <p className="text-xs font-medium uppercase tracking-wide text-indigo-600">
                          {block.eyebrow}
                        </p>
                      ) : null}
                      {block.heading ? (
                        <h2 className="mt-2 text-2xl font-medium text-zinc-900 sm:text-3xl">
                          {block.heading}
                        </h2>
                      ) : null}
                      {block.body ? (
                        <div className="prose prose-zinc mt-4 max-w-none prose-headings:font-medium prose-headings:text-zinc-900 prose-p:leading-8 prose-p:text-zinc-500 prose-li:text-zinc-500">
                          <RichText data={block.body} />
                        </div>
                      ) : null}
                    </div>
                  );
                }

                if (block.blockType === "statRow") {
                  const stats = block.stats ?? [];
                  // Tailwind needs literal class names, not interpolated
                  // ones — map the count to a fixed set of grid classes.
                  const gridCols =
                    stats.length >= 4
                      ? "sm:grid-cols-4"
                      : stats.length === 3
                        ? "sm:grid-cols-3"
                        : stats.length === 2
                          ? "sm:grid-cols-2"
                          : "sm:grid-cols-1";
                  return (
                    <div key={i}>
                      {block.eyebrow ? (
                        <p className="text-xs font-medium uppercase tracking-wide text-zinc-400">
                          {block.eyebrow}
                        </p>
                      ) : null}
                      <div
                        className={`grid grid-cols-1 gap-4 ${gridCols} ${block.eyebrow ? "mt-4" : ""}`}
                      >
                        {stats.map((stat, si) => (
                          <div
                            key={si}
                            className="rounded-2xl border border-zinc-200 bg-zinc-50 p-6"
                          >
                            <p className="text-3xl font-medium text-zinc-900">
                              {stat.value}
                            </p>
                            <p className="mt-1.5 text-sm leading-6 text-zinc-500">
                              {stat.label}
                            </p>
                          </div>
                        ))}
                      </div>
                      {block.citation ? (
                        <p className="mt-3 text-xs text-zinc-400">{block.citation}</p>
                      ) : null}
                    </div>
                  );
                }

                if (block.blockType === "imageGrid") {
                  const items = block.items ?? [];
                  const cols = block.columns === "1" ? 1 : 2;
                  return (
                    <div
                      key={i}
                      className={`grid grid-cols-1 gap-x-6 gap-y-10 ${cols === 2 ? "sm:grid-cols-2" : ""}`}
                    >
                      {items.map((item, ii) => {
                        const url = mediaImageUrl(item.image);
                        return (
                          <div key={ii}>
                            {url ? (
                              <div className="overflow-hidden rounded-2xl bg-zinc-50">
                                {/* eslint-disable-next-line @next/next/no-img-element */}
                                <img
                                  src={url}
                                  alt={item.title ?? ""}
                                  className="w-full object-cover"
                                />
                              </div>
                            ) : null}
                            {item.title ? (
                              <p className="mt-3 text-base font-semibold text-zinc-900">
                                {item.title}
                              </p>
                            ) : null}
                            {item.caption ? (
                              <p className="mt-1 text-sm leading-6 text-zinc-500">
                                {item.caption}
                              </p>
                            ) : null}
                          </div>
                        );
                      })}
                    </div>
                  );
                }

                if (block.blockType === "image") {
                  const url = mediaImageUrl(block.image);
                  if (!url) return null;
                  return (
                    <div key={i}>
                      <div className="overflow-hidden rounded-2xl bg-zinc-50">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={url} alt={block.caption ?? ""} className="w-full object-cover" />
                      </div>
                      {block.caption ? (
                        <p className="mt-3 text-sm text-zinc-400">{block.caption}</p>
                      ) : null}
                    </div>
                  );
                }

                return null;
              })}
            </div>

            <div aria-hidden className="hidden xl:block" />
          </div>
        ) : !hasCaseStudy(project) ? (
          <div className="mx-auto max-w-3xl">
            <p className="text-lg leading-8 text-zinc-500">Full case study coming soon.</p>
          </div>
        ) : null}
      </section>

      {/* ============================================================ */}
      {/* 3. NEXT PROJECT — previous / next                              */}
      {/* ============================================================ */}
      {previous || next ? (
        <section className="border-t border-zinc-100 px-6 py-10 sm:px-10">
          <div className="mx-auto flex max-w-3xl items-center justify-between gap-6">
            {previous ? (
              <a
                href={`/projects/${previous.slug}`}
                className="group flex items-center gap-3 text-sm text-zinc-500 hover:text-zinc-900"
              >
                <Arrow direction="left" className="h-4 w-4 shrink-0 transition-transform group-hover:-translate-x-1" />
                <span>
                  <span className="block text-xs uppercase tracking-wide text-zinc-400">
                    Previous
                  </span>
                  <span className="font-medium">{previous.title}</span>
                </span>
              </a>
            ) : (
              <span />
            )}

            {next ? (
              <a
                href={`/projects/${next.slug}`}
                className="group flex items-center gap-3 text-right text-sm text-zinc-500 hover:text-zinc-900"
              >
                <span>
                  <span className="block text-xs uppercase tracking-wide text-zinc-400">
                    Next
                  </span>
                  <span className="font-medium">{next.title}</span>
                </span>
                <Arrow direction="right" className="h-4 w-4 shrink-0 transition-transform group-hover:translate-x-1" />
              </a>
            ) : (
              <span />
            )}
          </div>
        </section>
      ) : null}

      <SiteFooter />
    </div>
  );
}
