import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ViewTransition } from "react";
import { RichText } from "@payloadcms/richtext-lexical/react";

import { CaseViews, parseCaseView } from "@/components/site/case-views";
import { ArrowRight, ArrowUpRight, laneIcon } from "@/components/site/icons";
import { JsonLd } from "@/components/site/json-ld";
import { RevealScope } from "@/components/site/reveal";
import { ScrollButtons } from "@/components/site/scroll-buttons";
import { ShowGallery } from "@/components/site/show-gallery";
import { caseChapters, caseShow, caseTldr, splitHighlight, type Chapter } from "@/lib/case-study";
import { LANE_LABEL, laneHref, otherLane } from "@/lib/lanes";
import {
  getProjectBySlug,
  getProjects,
  mediaImageUrl,
  projectCoverImageUrl,
  projectCoverVideoUrl,
  projectLane,
  projectStats,
  type PayloadProject,
} from "@/lib/payload-queries";
import { caseStudyJsonLd } from "@/lib/seo";
import { responsive } from "@/lib/image";
import { ContactStrip } from "@/components/site/contact-strip";

export const revalidate = 60;

export async function generateMetadata({ params }: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);
  if (!project) return {};
  const description = caseDescription(project);
  // The share image comes from ./opengraph-image.tsx.
  return {
    title: clean(project.title),
    description,
    alternates: { canonical: `/projects/${slug}` },
    openGraph: { type: "article", siteName: "Ademola Oshingbesan", title: clean(project.title), description },
  };
}

/** Plain-text summary for search results (TL;DR without the *emphasis* marks), about 160 characters. */
function caseDescription(project: PayloadProject): string | undefined {
  const text = (project.tldr?.replace(/\*/g, "") || project.description || "").replace(/\s+/g, " ").trim();
  if (!text) return undefined;
  return text.length > 160 ? `${text.slice(0, 157).replace(/\s+\S*$/, "")}…` : text;
}

function clean(title: string) {
  return title.replace(" — [TODO]", "");
}

// Page structure: hero → summary (TL;DR, stats, links) → Tell | Show → ending.
// The page title itself is the h1 in the left column (see @aside).
export default async function CaseStudyPage({ params, searchParams }: PageProps<"/projects/[slug]">) {
  const { slug } = await params;
  const view = parseCaseView((await searchParams).view);
  const [project, all] = await Promise.all([getProjectBySlug(slug), getProjects()]);
  if (!project) notFound();

  const lane = projectLane(project);
  const chapters = caseChapters(project);
  const designs = caseShow(project);
  const stats = projectStats(project);
  const whatIDid = project.whatIDid ?? [];
  // A "TL;DR" Text Section (rich text) wins over the plain TL;DR field.
  const tldrSection = caseTldr(project);
  const tldr = project.tldr || project.description;

  // "Up next" stays in this lane; cross-link offers the other side.
  const sameLane = all.filter((p) => p.slug && projectLane(p) === lane);
  const i = sameLane.findIndex((p) => p.id === project.id);
  const next = sameLane.length > 1 ? sameLane[(i + 1) % sameLane.length] : all.find((p) => p.slug && p.id !== project.id);
  const other = otherLane(lane);

  const facts = [
    { label: "Role", value: project.role || project.team?.map((t) => t.line).join(", ") },
    { label: "Timeline", value: project.timeline },
    { label: "Tools", value: project.tools?.map((t) => t.line).join(", ") },
  ].filter((f): f is { label: string; value: string } => Boolean(f.value));

  // ---- Tell: the story -------------------------------------------------
  const tell = (
    <div className="space-y-10 @min-[40rem]:space-y-12">
      {whatIDid.length ? <WhatIDid items={whatIDid.map((w) => w.line)} /> : null}
      {chapters.length ? (
        chapters.map((chapter, ci) => <ChapterCard key={chapter.id} chapter={chapter} number={ci + 1} />)
      ) : (
        <p data-reveal="soft" className="rounded-2xl bg-ground px-5 py-10 text-center text-muted">
          The full write-up is on its way.
        </p>
      )}
    </div>
  );

  return (
    <div data-lane={lane} className="@container">
      <JsonLd
        data={caseStudyJsonLd({
          title: clean(project.title),
          slug,
          description: caseDescription(project),
          year: project.year,
          image: projectCoverImageUrl(project),
        })}
      />
      <RevealScope className="space-y-8">
        {/* ---------------------------------------------------------- */}
        {/* Summary: hero, TL;DR, stats, links                           */}
        {/* ---------------------------------------------------------- */}
        <section aria-label="Summary" className="anim-enter">
          <Hero project={project} />

          {/* Facts inline on small screens (the side card is hidden there). */}
          {facts.length ? (
            <dl className="mt-4 grid grid-cols-2 gap-x-4 gap-y-3 min-[961px]:hidden">
              {facts.map((f) => (
                <div key={f.label}>
                  <dt className="label text-faint">{f.label}</dt>
                  <dd className="mt-0.5">{f.value}</dd>
                </div>
              ))}
            </dl>
          ) : null}
          {/* Live site on small screens (it's in the side card on desktop). */}
          {project.liveUrl ? (
            <a
              href={/^https?:\/\//.test(project.liveUrl) ? project.liveUrl : `https://${project.liveUrl}`}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex h-10 items-center gap-2 rounded-full bg-mode px-4 font-medium text-on-mode min-[961px]:hidden"
            >
              View live site <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          ) : null}

          {tldrSection ? (
            <div className="mt-8">
              <ChapterCard chapter={tldrSection} variant="summary" />
            </div>
          ) : tldr ? (
            <div className="mt-8">
              <p className="label mb-2 text-mode">TL;DR</p>
              <p className="max-w-[34ch] text-[22px] font-medium leading-[1.3] tracking-[-0.02em] text-balance @min-[34rem]:text-[26px] @min-[34rem]:leading-[1.25]">
                {splitHighlight(tldr).map((part, pi) =>
                  part.highlight ? (
                    <span key={pi} className="text-mode">
                      {part.text}
                    </span>
                  ) : (
                    part.text
                  ),
                )}
              </p>
            </div>
          ) : null}

          {stats.length ? <Stats stats={stats} /> : null}
        </section>

        {/* ---------------------------------------------------------- */}
        {/* Tell | Show (the switch only appears when there are designs) */}
        {/* ---------------------------------------------------------- */}
        {designs.length ? (
          <div>
            <CaseViews
              view={view}
              basePath={`/projects/${slug}`}
              tell={tell}
              show={<ShowGallery items={designs} />}
              tellCount={chapters.length}
              showCount={designs.length}
            />
          </div>
        ) : (
          tell
        )}

        {/* ---------------------------------------------------------- */}
        {/* Ending: up next + cross-links                                */}
        {/* ---------------------------------------------------------- */}
        <nav aria-label="More work" data-reveal="soft" className="grid gap-3 @min-[40rem]:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
          {next?.slug ? (
            <Link href={`/projects/${next.slug}`} className="group relative overflow-hidden rounded-2xl bg-ground p-4" data-lane={projectLane(next)}>
              <p className="label text-faint">Up next</p>
              <div className="mt-3 flex items-center gap-4">
                <div
                  className="relative aspect-[4/3] w-28 shrink-0 overflow-hidden rounded-xl"
                  style={{ background: next.brandColor || "var(--surface)" }}
                >
                  {projectCoverImageUrl(next) ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img {...responsive(projectCoverImageUrl(next), "(max-width: 960px) 50vw, 25vw")} alt="" className="h-full w-full object-cover transition-transform duration-500 ease-glide group-hover-fine:scale-[1.04]" />
                  ) : (
                    // No cover yet: the title on a gridded tile, like the Home placeholders.
                    <div className="relative flex h-full w-full items-end p-2.5">
                      <div
                        className="absolute inset-0 opacity-[0.18]"
                        style={{
                          backgroundImage:
                            "linear-gradient(color-mix(in srgb, var(--ink) 50%, transparent) 1px, transparent 1px), linear-gradient(90deg, color-mix(in srgb, var(--ink) 50%, transparent) 1px, transparent 1px)",
                          backgroundSize: "14px 14px",
                        }}
                        aria-hidden
                      />
                      <span className="relative line-clamp-2 text-[12px] font-semibold leading-tight text-ink/80">{clean(next.title)}</span>
                    </div>
                  )}
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-[17px] font-medium leading-tight">{clean(next.title)}</p>
                  <p className="mt-1 inline-flex items-center gap-1.5 text-muted">
                    <span className="text-mode">{laneIcon(projectLane(next), "h-3.5 w-3.5")}</span>
                    {LANE_LABEL[projectLane(next)]}
                  </p>
                </div>
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-ink text-on-ink transition-transform duration-300 ease-spring group-hover-fine:translate-x-1">
                  <ArrowRight className="h-4 w-4" />
                </span>
              </div>
            </Link>
          ) : null}
          <div className="grid gap-3">
            <Link href={laneHref(lane)} className="group flex items-center justify-between rounded-2xl bg-ground px-4 py-3.5">
              <span>
                More <span className="text-mode">{LANE_LABEL[lane]}</span> work
              </span>
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover-fine:-translate-y-0.5 group-hover-fine:translate-x-0.5" />
            </Link>
            <Link href={laneHref(other)} data-lane={other} className="group flex items-center justify-between rounded-2xl bg-ground px-4 py-3.5">
              <span>
                See the <span className="text-mode">{LANE_LABEL[other]}</span> side
              </span>
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover-fine:-translate-y-0.5 group-hover-fine:translate-x-0.5" />
            </Link>
          </div>
        </nav>

        <ContactStrip />
      </RevealScope>
      <ScrollButtons />
    </div>
  );
}

// Big cover on the brand mat, with the year and project type as chips.
function Hero({ project }: { project: PayloadProject }) {
  const image = projectCoverImageUrl(project);
  const video = projectCoverVideoUrl(project);
  const chips = [project.year, project.projectType?.trim()].filter(Boolean) as string[];
  return (
    <div
      className="relative overflow-hidden rounded-2xl"
      style={{ background: project.brandColor || "var(--ground)", aspectRatio: "16 / 10", containerType: "inline-size" }}
    >
      <ViewTransition name={`project-media-${project.slug}`} share="morph" default="none">
        <div className="absolute inset-0 animate-[hero-settle_0.9s_cubic-bezier(.22,1,.36,1)_both]">
          {video ? (
            <video className="h-full w-full object-cover" src={video} poster={image} autoPlay muted loop playsInline aria-hidden />
          ) : image ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img {...responsive(image, "(max-width: 960px) 100vw, 60vw")} alt={`${clean(project.title)}: cover`} className="h-full w-full object-cover" fetchPriority="high" />
          ) : (
            <div className="flex h-full items-end p-6">
              <span className="text-[clamp(26px,5.5cqw,52px)] font-semibold leading-none tracking-[-0.03em] text-ink/80">{clean(project.title)}</span>
            </div>
          )}
        </div>
      </ViewTransition>
      {chips.length ? (
        <div className="absolute left-3 top-3 flex flex-wrap gap-1.5">
          {chips.map((c) => (
            <span key={c} className="label tabular rounded-full bg-surface/90 px-2.5 py-1 text-ink shadow-sm backdrop-blur">
              {c}
            </span>
          ))}
        </div>
      ) : null}
    </div>
  );
}

// 1 stat: a wide highlight strip. 2 or 3: an even row that fills the width.
function Stats({ stats }: { stats: { value: string; label: string }[] }) {
  if (stats.length === 1) {
    const s = stats[0];
    return (
      <div className="anim-pop mt-6 flex flex-col gap-1 rounded-2xl bg-ground p-5 @min-[34rem]:flex-row @min-[34rem]:items-center @min-[34rem]:gap-6 [--d:150ms]">
        <p className="tabular shrink-0 text-[40px] font-medium leading-none tracking-[-0.02em] text-mode">{s.value}</p>
        <p className="text-[15px] leading-6 text-muted">{s.label}</p>
      </div>
    );
  }
  return (
    <div className={`mt-6 grid gap-3 ${stats.length === 2 ? "@min-[34rem]:grid-cols-2" : "@min-[34rem]:grid-cols-3"}`}>
      {stats.map((s, si) => (
        <div key={si} className="anim-pop rounded-2xl bg-ground p-4" style={{ "--d": `${150 + si * 90}ms` } as React.CSSProperties}>
          <p className="tabular text-[32px] font-medium leading-none tracking-[-0.02em] text-mode">{s.value}</p>
          <p className="mt-2 leading-5 text-muted">{s.label}</p>
        </div>
      ))}
    </div>
  );
}

// "My part": a compact checklist, not another chapter.
function WhatIDid({ items }: { items: string[] }) {
  return (
    <section data-reveal="soft" aria-labelledby="did-heading" className="px-1">
      <h2 id="did-heading" className="label mb-3 text-faint">
        My part
      </h2>
      <ul className="grid gap-x-8 gap-y-3 @min-[40rem]:grid-cols-2">
        {items.map((line, wi) => (
          <li key={wi} className="flex gap-3 text-[15px] leading-6 text-ink/85">
            <span className="mt-[3px] grid h-[18px] w-[18px] shrink-0 place-items-center rounded-full bg-mode text-on-mode" aria-hidden>
              <svg viewBox="0 0 24 24" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                <path d="m5 12 5 5 9-10" />
              </svg>
            </span>
            {line}
          </li>
        ))}
      </ul>
    </section>
  );
}

// One chapter, straight on the page (no box), stacked and left-aligned:
// numbered label, heading, then the text, with the chapter's images after
// it. A hairline above each chapter marks where a new section starts. The
// TL;DR ("summary") sits plainly under the cover, without number or line,
// with "TL;DR" as its heading.
function ChapterCard({ chapter, number, variant = "chapter" }: { chapter: Chapter; number?: number; variant?: "chapter" | "summary" }) {
  // The TL;DR shows "TL;DR" as its heading (or its own heading, if set), not as a small label.
  if (variant === "summary") chapter = { ...chapter, kicker: null, title: chapter.title || "TL;DR" };
  const hasText = chapter.kicker || chapter.title || chapter.body;
  // Larger opening paragraph, except when the section opens with a numbered
  // point ("1. …"): then every point keeps the same size.
  const lead = variant === "chapter" && !opensWithNumberedPoint(chapter.body);
  const frame =
    variant === "summary"
      ? "px-1"
      : "border-t border-line px-1 pt-10 @min-[40rem]:pt-12";
  return (
    <section id={chapter.id} className={`scroll-mt-8 ${frame}`} data-reveal="soft" aria-labelledby={chapter.title ? `${chapter.id}-title` : undefined}>
      {hasText ? (
        <div>
          {chapter.kicker || number ? (
            <p className="label mb-2.5 flex items-center text-mode">
              {number ? (
                <>
                  <span className="tabular">{String(number).padStart(2, "0")}</span>
                  {chapter.kicker ? <span className="mx-2.5 h-px w-5 bg-current opacity-40" aria-hidden /> : null}
                </>
              ) : null}
              {chapter.kicker}
            </p>
          ) : null}
          {chapter.title ? (
            <h2 id={`${chapter.id}-title`} className="text-[clamp(22px,3.6cqw,30px)] font-medium leading-[1.15] tracking-[-0.02em] text-pretty">
              {chapter.title}
            </h2>
          ) : null}
          {chapter.body ? (
            <div className={`case-prose ${lead ? "case-lead" : ""} prose max-w-none text-[15px] leading-[26px] text-ink/80 prose-headings:mt-7 prose-headings:mb-2 prose-headings:text-[17px] prose-headings:font-semibold prose-headings:text-ink prose-strong:text-ink prose-a:text-mode prose-li:marker:text-mode prose-p:my-3 first:prose-p:mt-0 prose-img:my-6 prose-img:block prose-img:h-auto prose-img:w-full prose-img:rounded-xl prose-img:ring-1 prose-img:ring-line ${chapter.kicker || chapter.title ? "mt-4" : ""}`}>
              <RichText data={chapter.body} />
            </div>
          ) : null}
        </div>
      ) : null}

      {chapter.media.map((block, bi) => (
        <div key={bi} className={hasText || bi > 0 ? "mt-6" : ""}>
          <ChapterMedia block={block} />
        </div>
      ))}
    </section>
  );
}

// True when the first paragraph's text starts like "1." or "1)".
function opensWithNumberedPoint(body: Chapter["body"]): boolean {
  const first = (body?.root?.children ?? [])[0] as { type?: string; children?: { text?: string }[] } | undefined;
  if (first?.type !== "paragraph") return false;
  const text = (first.children ?? []).map((c) => c.text ?? "").join("");
  return /^\s*\d+[.)]\s/.test(text);
}

type MediaBlock = Chapter["media"][number];

// What can sit inside a chapter: stat rows, options, and images placed "In the story".
function ChapterMedia({ block }: { block: MediaBlock }) {
  if (block.blockType === "statRow") return <StatRow block={block} />;
  if (block.blockType === "options") return <Options block={block} />;
  if (block.blockType === "image") {
    const url = mediaImageUrl(block.image);
    if (!url) return null;
    return <StoryFigure url={url} caption={block.caption} />;
  }
  const items = (block.items ?? []).filter((it) => mediaImageUrl(it.image));
  return (
    <div className={`grid gap-4 ${block.columns === "1" ? "" : "@min-[34rem]:grid-cols-2"}`}>
      {items.map((it, ii) => (
        <StoryFigure key={ii} url={mediaImageUrl(it.image) as string} title={it.title} caption={it.caption} />
      ))}
    </div>
  );
}

function StoryFigure({ url, title, caption }: { url: string; title?: string | null; caption?: string | null }) {
  return (
    <figure data-reveal="pop">
      {/* No mat: rounded corners and a hairline edge, so images with a white
          background still read as a picture on the grey card. */}
      <div className="overflow-hidden rounded-xl ring-1 ring-line">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img {...responsive(url, "(max-width: 960px) 100vw, 60vw")} alt={title || caption || ""} loading="lazy" className="block w-full" />
      </div>
      {title || caption ? (
        <figcaption className="mt-3 flex gap-2.5 px-0.5 text-[13px] leading-5">
          <span className="mt-[9px] h-px w-4 shrink-0 bg-mode" aria-hidden />
          <span>
            {title ? <span className="block font-medium text-ink">{title}</span> : null}
            {caption ? <span className="block text-muted">{caption}</span> : null}
          </span>
        </figcaption>
      ) : null}
    </figure>
  );
}

// Options considered for a decision, side by side; the chosen one is
// outlined in the lane colour with a "Chosen" tag.
function Options({ block }: { block: Extract<MediaBlock, { blockType: "options" }> }) {
  const options = block.options ?? [];
  if (!options.length) return null;
  return (
    <div>
      {block.title ? <p className="label mb-3 text-faint">{block.title}</p> : null}
      <div className={`grid gap-3 @min-[34rem]:grid-cols-2 ${options.length > 2 ? "@min-[48rem]:grid-cols-3" : ""}`}>
        {options.map((o, oi) => (
          <div
            key={oi}
            data-reveal="pop"
            className={`rounded-xl p-4 ${o.chosen ? "bg-[color-mix(in_srgb,var(--mode)_7%,var(--ground))] ring-[1.5px] ring-mode" : "bg-ground"}`}
          >
            <div className="flex items-start justify-between gap-3">
              <p className="font-medium leading-6">
                <span className="tabular mr-1.5 text-faint">{String.fromCharCode(65 + oi)}.</span>
                {o.name}
              </p>
              {o.chosen ? (
                <span className="label shrink-0 rounded-full bg-mode px-2 py-0.5 text-[10px] text-on-mode">Chosen</span>
              ) : null}
            </div>
            {o.description ? <p className="mt-1.5 text-[14px] leading-[22px] text-muted">{o.description}</p> : null}
          </div>
        ))}
      </div>
    </div>
  );
}

function StatRow({ block }: { block: Extract<MediaBlock, { blockType: "statRow" }> }) {
  const stats = block.stats ?? [];
  return (
    <div>
      {block.eyebrow ? <p className="label mb-3 text-faint">{block.eyebrow}</p> : null}
      <div className="grid gap-3 @min-[34rem]:grid-cols-2 @min-[48rem]:grid-cols-3">
        {stats.map((s, si) => (
          <div key={si} data-reveal="pop" className="rounded-xl bg-ground p-4">
            <p className="tabular text-[32px] font-medium leading-none tracking-[-0.02em]">{s.value}</p>
            <p className="mt-2 leading-5 text-muted">{s.label}</p>
          </div>
        ))}
      </div>
      {block.citation ? <p className="mt-2 text-[12px] leading-5 text-faint">{block.citation}</p> : null}
    </div>
  );
}
