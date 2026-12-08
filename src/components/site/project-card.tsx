"use client";

import Link from "next/link";
import { useEffect, useRef, ViewTransition } from "react";

import { ArrowRight, LockIcon, laneIcon } from "@/components/site/icons";
import type { Lane } from "@/lib/lanes";

// A project on its brand-colour mat. At rest you see only the work and a
// small lane chip. On hover (real mice only) the media's bottom edge lifts
// by exactly the caption's height, the picture drifts up inside the clip,
// the caption rises into the gap and the chip springs open to show
// title │ ROLE →. Touch devices just show the caption under the card.
// See REFERENCE_ANALYSIS.md §5.4.

export type ProjectCardData = {
  key: string;
  slug?: string | null;
  title: string;
  role?: string | null;
  oneLiner?: string | null;
  year?: string | null;
  lane: Lane;
  brandColor?: string | null;
  imageUrl?: string;
  videoUrl?: string;
  aspect: string;
  href: string | null;
  external: boolean;
  wip: boolean;
};

export function ProjectCard({ project, index }: { project: ProjectCardData; index: number }) {
  const rootRef = useRef<HTMLElement>(null);
  const captionRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const tagRef = useRef<HTMLSpanElement>(null);

  // Measure the caption once (and on resize) so the reveal opens exactly as
  // far as it needs to.
  useEffect(() => {
    const root = rootRef.current;
    const caption = captionRef.current;
    if (!root || !caption) return;
    const set = () => root.style.setProperty("--rv", `${caption.offsetHeight + 16}px`);
    set();
    const ro = new ResizeObserver(set);
    ro.observe(caption);
    return () => ro.disconnect();
  }, []);

  // Clips only play while on screen.
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      video.pause();
      return;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) void video.play().catch(() => {});
        else video.pause();
      },
      { threshold: 0.15 },
    );
    io.observe(video);
    return () => io.disconnect();
  }, []);

  // "Work in progress" tag follows the cursor inside locked cards.
  function onMove(e: React.PointerEvent) {
    const tag = tagRef.current;
    const root = rootRef.current;
    if (!tag || !root || e.pointerType !== "mouse") return;
    const r = root.getBoundingClientRect();
    const x = Math.min(Math.max(e.clientX - r.left, tag.offsetWidth / 2 + 8), r.width - tag.offsetWidth / 2 - 8);
    const y = Math.min(Math.max(e.clientY - r.top - 28, 8), r.height - tag.offsetHeight - 8);
    tag.style.transform = `translate(${x - tag.offsetWidth / 2}px, ${y}px)`;
  }

  const mediaName = project.slug ? `project-media-${project.slug}` : undefined;

  const hasCover = Boolean(project.videoUrl || project.imageUrl);
  const coverEl = project.videoUrl ? (
    <video
      ref={videoRef}
      className="h-full w-full object-cover object-top"
      src={project.videoUrl}
      poster={project.imageUrl}
      muted
      loop
      playsInline
      preload="metadata"
      aria-hidden
    />
  ) : project.imageUrl ? (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={project.imageUrl}
      alt=""
      className="h-full w-full object-cover object-top"
      loading={index < 2 ? "eager" : "lazy"}
      decoding="async"
    />
  ) : null;

  // The mat (brand colour, else neutral) sets the card's shape; the cover sits
  // inset on it with an even border, like a framed print.
  const media = (
    <div
      className="pcard-media"
      style={{ aspectRatio: project.aspect, background: project.brandColor || "var(--ground)" }}
    >
      {hasCover ? (
        <div className="absolute inset-0 p-[4.5%]">
          <div className="relative h-full w-full overflow-hidden rounded-[10px] shadow-[0_10px_28px_-14px_rgb(0_0_0/0.45)]">
            <MaybeTransition name={mediaName}>
              <div className="pcard-media-inner">{coverEl}</div>
            </MaybeTransition>
          </div>
        </div>
      ) : (
        <MaybeTransition name={mediaName}>
          <div className="pcard-media-inner">
            <Placeholder title={project.title} />
          </div>
        </MaybeTransition>
      )}
    </div>
  );

  const chip = (
    <span className="pcard-chip" aria-hidden>
      <span className="pcard-chip-icon grid h-[18px] w-[18px] place-items-center">
        {project.wip ? <LockIcon className="h-3.5 w-3.5" /> : laneIcon(project.lane, "h-3.5 w-3.5")}
      </span>
      <span className="pcard-chip-more">
        <span className="font-medium">{project.title}</span>
        {project.role ? (
          <>
            <span className="h-3 w-px bg-white/40" />
            <span className="label text-[11px] opacity-90">{project.role}</span>
          </>
        ) : null}
        {!project.wip ? <ArrowRight className="pcard-arrow h-3.5 w-3.5" /> : null}
      </span>
    </span>
  );

  const caption = (
    <div ref={captionRef} className="pcard-caption">
      <div className="flex items-baseline justify-between gap-4">
        <p className="min-w-0">
          <span className="font-medium">{project.title}</span>
          {project.oneLiner ? <span className="text-muted"> — {project.oneLiner}</span> : null}
        </p>
        {project.year ? <span className="tabular shrink-0 text-faint">{project.year}</span> : null}
      </div>
    </div>
  );

  const inner = (
    <>
      {media}
      {chip}
      {caption}
    </>
  );

  const common = {
    className: "pcard anim-pop",
    "data-lane": project.lane,
    style: { "--d": `${500 + index * 70}ms`, order: index } as React.CSSProperties,
  };

  if (project.wip || !project.href) {
    return (
      <article
        ref={rootRef as React.RefObject<HTMLElement>}
        {...common}
        className={`${common.className} group cursor-default`}
        aria-label={`${project.title} (work in progress)`}
        onPointerMove={onMove}
      >
        {inner}
        <span
          ref={tagRef}
          className="label pointer-events-none absolute left-0 top-0 z-10 inline-flex items-center gap-1.5 rounded-full bg-ink px-3 py-1.5 text-on-ink opacity-0 transition-opacity group-hover-fine:opacity-100"
          aria-hidden
        >
          <LockIcon className="h-3 w-3" /> Work in progress
        </span>
      </article>
    );
  }

  const label = `${project.title}${project.role ? `, ${project.role}` : ""}`;
  return project.external ? (
    <a
      ref={rootRef as React.RefObject<HTMLAnchorElement>}
      href={project.href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${label} (opens in a new tab)`}
      {...common}
    >
      {inner}
    </a>
  ) : (
    <Link ref={rootRef as React.RefObject<HTMLAnchorElement>} href={project.href} aria-label={label} {...common}>
      {inner}
    </Link>
  );
}

function MaybeTransition({ name, children }: { name?: string; children: React.ReactNode }) {
  if (!name) return <>{children}</>;
  return (
    <ViewTransition name={name} share="morph" default="none">
      {children}
    </ViewTransition>
  );
}

// No cover yet: the title, set large on the mat, so unfinished entries still
// look composed rather than broken.
function Placeholder({ title }: { title: string }) {
  return (
    <div className="relative flex h-full w-full items-start p-[6cqw]">
      <div
        className="absolute inset-0 opacity-[0.18]"
        style={{
          backgroundImage:
            "linear-gradient(color-mix(in srgb, var(--ink) 50%, transparent) 1px, transparent 1px), linear-gradient(90deg, color-mix(in srgb, var(--ink) 50%, transparent) 1px, transparent 1px)",
          backgroundSize: "24px 24px",
        }}
        aria-hidden
      />
      <span className="relative max-w-[85%] text-[clamp(20px,6.5cqw,34px)] font-semibold leading-[1.1] tracking-[-0.03em] text-ink/80 text-balance">{title}</span>
    </div>
  );
}
