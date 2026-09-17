import { notFound } from "next/navigation";
import { RichText } from "@payloadcms/richtext-lexical/react";

import { SiteNav } from "@/components/nav";
import { SiteFooter } from "@/components/footer";
import {
  getProjectBySlug,
  projectCoverImageUrl,
  hasCaseStudy,
} from "@/lib/payload-queries";

export const revalidate = 60;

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

export default async function ProjectCaseStudyPage({
  params,
}: PageProps<"/projects/[slug]">) {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);

  if (!project) notFound();

  const coverImageUrl = projectCoverImageUrl(project);

  return (
    <div className="flex flex-1 flex-col bg-white">
      <SiteNav />

      <section className="px-6 py-16 sm:px-10 sm:py-20">
        <div className="mx-auto max-w-3xl">
          <a
            href="/projects"
            className="text-sm font-medium text-zinc-500 underline decoration-zinc-300 underline-offset-4 transition-colors hover:text-zinc-900 hover:decoration-zinc-900"
          >
            ← Projects
          </a>

          <div className="mt-6 flex flex-wrap items-baseline justify-between gap-4">
            <h1 className="text-4xl font-medium text-zinc-900 sm:text-5xl">
              {project.title}
            </h1>
            <span className="shrink-0 text-sm text-zinc-400">
              {project.category} · {project.year}
            </span>
          </div>

          {project.description ? (
            <p className="mt-5 text-lg leading-8 text-zinc-500">{project.description}</p>
          ) : null}

          {project.liveUrl ? (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-zinc-900 hover:opacity-70"
            >
              View Live Site
              <ArrowUpRight />
            </a>
          ) : null}

          {coverImageUrl ? (
            <div className="mt-10 overflow-hidden rounded-[28px] bg-zinc-50">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={coverImageUrl}
                alt={project.title}
                className="w-full object-cover"
              />
            </div>
          ) : null}

          <div className="prose prose-zinc mt-10 max-w-none prose-headings:font-medium prose-headings:text-zinc-900 prose-p:leading-8 prose-p:text-zinc-500">
            {hasCaseStudy(project) ? (
              <RichText data={project.caseStudy!} />
            ) : (
              <p className="text-lg leading-8 text-zinc-500">
                Full case study coming soon.
              </p>
            )}
          </div>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}
