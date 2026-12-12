"use client";

import Link from "next/link";
import { useState } from "react";

import { ArrowUpRight, DownloadIcon } from "@/components/site/icons";
import type { LaneTag, ResumeData, ResumeEntry } from "@/lib/resume";

// The web résumé. Two views of the same data: a formatted document and the
// raw JSON (for the developer side). Prints to a clean one-column PDF.

type View = "formatted" | "json";
type Section = { id: string; title: string; heading: string };

const laneDot: Record<LaneTag, string> = {
  design: "bg-design",
  engineering: "bg-engineering",
  both: "bg-[linear-gradient(90deg,var(--design)_50%,var(--engineering)_50%)]",
};

function Dot({ lane }: { lane: LaneTag | null }) {
  return <span className={`inline-block h-1.5 w-1.5 shrink-0 rounded-full ${lane ? laneDot[lane] : "bg-faint"}`} aria-hidden />;
}

export function PrintButton({ className = "" }: { className?: string }) {
  return (
    <button
      type="button"
      data-track="resume_saved"
      onClick={() => window.print()}
      className={`group label inline-flex items-center gap-2 rounded-full bg-ink py-1 pl-3.5 pr-1 text-[12px] text-on-ink transition-transform active:scale-[0.98] ${className}`}
    >
      Save as PDF
      <span className="grid h-6 w-6 place-items-center rounded-full bg-on-ink/15">
        <DownloadIcon className="h-3 w-3 transition-transform duration-300 ease-spring group-hover-fine:translate-y-px" />
      </span>
    </button>
  );
}

export function ResumeView({ data, json, sections }: { data: ResumeData; json: unknown; sections: Section[] }) {
  const [view, setView] = useState<View>("formatted");

  return (
    <article className="resume @container min-[961px]:pr-14" aria-label={`${data.name}, résumé`}>
      {/* File bar */}
      <div className="resume-bar mb-8 flex flex-wrap items-center justify-between gap-3 border-b border-line pb-4">
        <p className="label flex items-center gap-2.5 text-faint">
          <span className="flex gap-1" aria-hidden>
            <span className="h-2 w-2 rounded-full bg-design" />
            <span className="h-2 w-2 rounded-full bg-engineering" />
          </span>
          <span>resume.{view === "json" ? "json" : "tsx"}</span>
          <span className="hidden text-line @min-[34rem]:inline">/</span>
          <span className="hidden normal-case tracking-normal @min-[34rem]:inline">Updated {data.updated}</span>
        </p>

        <div role="tablist" aria-label="Résumé view" className="relative grid grid-cols-2 rounded-full bg-ground p-1 print:hidden">
          <span
            className={`absolute bottom-1 left-1 top-1 w-[calc((100%-8px)/2)] rounded-full bg-surface shadow-[0_2px_8px_-3px_rgb(0_0_0/0.25)] transition-transform duration-400 ease-spring ${view === "json" ? "translate-x-full" : ""}`}
            aria-hidden
          />
          {(["formatted", "json"] as View[]).map((v) => (
            <button
              key={v}
              type="button"
              role="tab"
              aria-selected={view === v}
              data-track="resume_view_switched"
              data-track-view={v}
              onClick={() => setView(v)}
              className={`label relative h-8 px-3.5 text-[11px] transition-colors ${view === v ? "text-ink" : "text-faint"}`}
            >
              {v === "formatted" ? "Formatted" : "JSON"}
            </button>
          ))}
        </div>
      </div>

      {view === "json" ? <JsonView value={json} /> : <Formatted data={data} sections={sections} />}
    </article>
  );
}

/* ------------------------------------------------------------------ */

function SectionBlock({ id, n, title, children }: { id: string; n: number; title: string; children: React.ReactNode }) {
  return (
    <section id={id} className="resume-section scroll-mt-24 pt-10" aria-labelledby={`${id}-h`}>
      <h2
        id={`${id}-h`}
        className="relative mb-6 flex items-baseline gap-3 border-b border-line pb-2.5 text-[14.5px] font-semibold uppercase tracking-[0.06em]"
      >
        <span className="resume-num label tabular text-[11px] font-medium">{String(n).padStart(2, "0")}</span>
        <span>{title}</span>
        <span className="resume-accent absolute -bottom-px left-0 h-[2px] w-12 rounded-full" aria-hidden />
      </h2>
      {children}
    </section>
  );
}

function Period({ children }: { children: React.ReactNode }) {
  return <span className="label tabular shrink-0 whitespace-nowrap pt-[3px] text-[11px] text-faint">{children}</span>;
}

// One role: a job, a leadership post, a volunteer role.
function Entry({ e, timeline }: { e: ResumeEntry; timeline?: boolean }) {
  return (
    <li className={`resume-entry relative ${timeline ? "pl-6" : ""}`} data-tone={e.lane ?? "none"}>
      {timeline ? (
        <span className="absolute left-0 top-[7px] grid h-[11px] w-[11px] place-items-center rounded-full bg-surface ring-1 ring-line" aria-hidden>
          <Dot lane={e.lane} />
        </span>
      ) : null}
      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-0.5">
        <h3 className="font-medium tracking-[-0.01em]">{e.role}</h3>
        {e.period ? <Period>{e.period}</Period> : null}
      </div>
      <p className="mt-0.5 text-[14px]">
        <span className="resume-org font-medium">{e.organisation}</span>
        {e.location ? <span className="text-faint"> · {e.location}</span> : null}
      </p>
      {e.blurb ? <p className="mt-1.5 text-[13px] italic leading-5 text-faint">{e.blurb}</p> : null}
      {e.highlights.length ? (
        <ul className="mt-3 space-y-2">
          {e.highlights.map((h) => (
            <li key={h} className="grid grid-cols-[14px_minmax(0,1fr)] gap-1.5 text-[14px] leading-6 text-muted">
              <span className="resume-bullet pt-[1px] font-mono text-[12px]" aria-hidden>
                ›
              </span>
              <span>{h}</span>
            </li>
          ))}
        </ul>
      ) : null}
    </li>
  );
}

function ProjectLink({ href, label }: { href: string; label: string }) {
  const cls =
    "label inline-flex shrink-0 items-center gap-1 rounded-full bg-ground px-2.5 py-1 text-[10px] text-ink transition-colors hover:bg-line";
  const inner = (
    <>
      {label}
      <ArrowUpRight className="h-2.5 w-2.5" />
    </>
  );
  return /^https?:/.test(href) ? (
    <a href={href} target="_blank" rel="noopener noreferrer" className={cls}>
      {inner}
    </a>
  ) : (
    <Link href={href} className={cls}>
      {inner}
    </Link>
  );
}

function Formatted({ data, sections }: { data: ResumeData; sections: Section[] }) {
  const num = (id: string) => sections.findIndex((s) => s.id === id) + 1;
  const has = (id: string) => sections.some((s) => s.id === id);
  const heading = (id: string) => sections.find((s) => s.id === id)?.heading ?? "";
  const skillCols: { key: keyof ResumeData["skills"]; label: string; lane: LaneTag }[] = [
    { key: "design", label: "Design", lane: "design" },
    { key: "engineering", label: "Engineering", lane: "engineering" },
    { key: "both", label: "Where they meet", lane: "both" },
  ];

  return (
    <div className="anim-enter">
      {/* Header */}
      <header className="pb-2">
        <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-4">
          <div className="min-w-0">
            <h1 className="text-[clamp(30px,5cqw,44px)] font-semibold leading-[1.05] tracking-[-0.035em]">{data.name}</h1>
            <p className="mt-2 text-[17px] font-medium tracking-[-0.01em]">
              {data.title === "Product Designer & Design Engineer" ? (
                <>
                  <span className="text-design">Product Designer</span>
                  <span className="text-faint"> &amp; </span>
                  <span className="text-engineering">Design Engineer</span>
                </>
              ) : (
                data.title
              )}
            </p>
          </div>
          {/* Contact: just the names, each one a link. Links stay clickable in the PDF. */}
          <ul className="flex flex-wrap gap-x-5 gap-y-1.5 pb-1" aria-label="Contact">
            {data.contact.map((c) => {
              const mail = c.href.startsWith("mailto:");
              return (
                <li key={c.label}>
                  <a
                    href={c.href}
                    title={c.value}
                    target={mail ? undefined : "_blank"}
                    rel={mail ? undefined : "noopener noreferrer"}
                    className="group inline-flex items-center gap-1 text-[14px] font-medium underline decoration-line decoration-1 underline-offset-4 transition-colors hover:decoration-ink"
                  >
                    {c.label}
                    <span aria-hidden className="text-[12px] text-faint transition-transform group-hover:-translate-y-px group-hover:translate-x-px">
                      ↗
                    </span>
                  </a>
                </li>
              );
            })}
          </ul>
        </div>
        {data.summary ? <p className="mt-5 text-[15px] leading-7 text-muted">{data.summary}</p> : null}
      </header>

      {has("education") ? (
        <SectionBlock id="education" n={num("education")} title={heading("education")}>
          <ul className="space-y-6">
            {data.education.map((ed) => (
              <li key={ed.institution}>
                <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-0.5">
                  <h3 className="font-medium tracking-[-0.01em]">{ed.institution}</h3>
                  {ed.period ? <Period>{ed.period}</Period> : null}
                </div>
                <p className="mt-0.5 text-[14px] font-medium text-muted">{ed.degree}</p>
                {ed.honours ? (
                  <p className="mt-2.5 inline-flex items-baseline gap-2 rounded-lg bg-ground px-2.5 py-1.5 text-[13px]">
                    <span className="mt-[7px] h-1.5 w-1.5 shrink-0 self-start rounded-full bg-design" aria-hidden />
                    {ed.honours}
                  </p>
                ) : null}
                {ed.courses.length ? (
                  <dl className="mt-4 space-y-3">
                    {ed.courses.map((c) => (
                      <div key={c.title}>
                        <dt className="label text-[10.5px] text-faint">{c.title}</dt>
                        <dd className="mt-1 text-[14px] leading-6 text-muted">{c.text}</dd>
                      </div>
                    ))}
                  </dl>
                ) : null}
              </li>
            ))}
          </ul>
        </SectionBlock>
      ) : null}

      {has("experience") ? (
        <SectionBlock id="experience" n={num("experience")} title={heading("experience")}>
          <ol className="resume-timeline relative space-y-8">
            {data.experience.map((e) => (
              <Entry key={`${e.organisation}-${e.role}`} e={e} timeline />
            ))}
          </ol>
        </SectionBlock>
      ) : null}

      {has("projects") ? (
        <SectionBlock id="projects" n={num("projects")} title={heading("projects")}>
          <ul className="space-y-6">
            {data.projects.map((p) => (
              <li key={p.title}>
                <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1">
                  <h3 className="flex items-center gap-2 tracking-[-0.01em]">
                    <Dot lane={p.lane} />
                    <span className="font-medium">{p.title}</span>
                    {p.subtitle ? <span className="text-muted">— {p.subtitle}</span> : null}
                  </h3>
                  {p.link ? <ProjectLink href={p.link} label={p.linkLabel} /> : null}
                </div>
                {p.description ? <p className="mt-1.5 text-[14px] leading-6 text-muted">{p.description}</p> : null}
              </li>
            ))}
          </ul>
        </SectionBlock>
      ) : null}

      {has("leadership") ? (
        <SectionBlock id="leadership" n={num("leadership")} title={heading("leadership")}>
          <ul className="resume-list space-y-6">
            {data.leadership.map((e) => (
              <Entry key={`${e.organisation}-${e.role}`} e={e} />
            ))}
          </ul>
          {data.additionalLeadership ? (
            <div className="mt-7 rounded-xl bg-ground px-4 py-3">
              <p className="label text-[10.5px] text-faint">Additional leadership &amp; service</p>
              <p className="mt-1 text-[14px] leading-6 text-muted">{data.additionalLeadership}</p>
            </div>
          ) : null}
        </SectionBlock>
      ) : null}

      {has("community") ? (
        <SectionBlock id="community" n={num("community")} title={heading("community")}>
          <ul className="resume-list space-y-6">
            {data.community.map((e) => (
              <Entry key={`${e.organisation}-${e.role}`} e={e} />
            ))}
          </ul>
        </SectionBlock>
      ) : null}

      {has("awards") ? (
        <SectionBlock id="awards" n={num("awards")} title={heading("awards")}>
          <ol className="space-y-2.5">
            {data.awards.map((a, i) => (
              <li key={a} className="grid grid-cols-[28px_minmax(0,1fr)] gap-2 text-[14px] leading-6">
                <span className="resume-num label tabular pt-[3px] text-[11px]">{String(i + 1).padStart(2, "0")}</span>
                <span>{a}</span>
              </li>
            ))}
          </ol>
        </SectionBlock>
      ) : null}

      <SectionBlock id="skills" n={num("skills")} title={heading("skills")}>
        <div className="space-y-5">
          {skillCols
            .filter((c) => data.skills[c.key].length)
            .map((c) => (
              <div key={c.key} className="resume-skill-group">
                <p className="label mb-2.5 flex items-center gap-2 text-[11px]">
                  <Dot lane={c.lane} />
                  {c.label}
                </p>
                <ul className="flex flex-wrap gap-1.5">
                  {data.skills[c.key].map((s) => (
                    <li key={s} data-tone={c.lane} className="resume-chip rounded-md border px-2.5 py-1 text-[13px]">
                      {s}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
        </div>
        {/* Written like code: the developer half of the page. */}
        <p className="resume-code mt-6 rounded-xl bg-ground px-4 py-3 font-mono text-[12.5px] leading-6">
          <span className="text-design">const</span> <span className="text-ink">tools</span> <span className="text-faint">=</span>{" "}
          <span className="text-faint">[</span>
          {data.tools.map((t, i) => (
            <span key={t}>
              <span className="text-engineering">&quot;{t}&quot;</span>
              {i < data.tools.length - 1 ? <span className="text-faint">, </span> : null}
            </span>
          ))}
          <span className="text-faint">];</span>
        </p>
      </SectionBlock>

      {has("certifications") ? (
        <SectionBlock id="certifications" n={num("certifications")} title={heading("certifications")}>
          <ul className="divide-y divide-line">
            {data.certifications.map((c) => (
              <li key={c.title} className="flex items-baseline justify-between gap-x-4 py-2 first:pt-0 last:pb-0">
                <span className="min-w-0">
                  <span className="text-[14px]">{c.title}</span>
                  {c.issuer ? <span className="text-[14px] text-faint"> · {c.issuer}</span> : null}
                </span>
                {c.date ? <Period>{c.date}</Period> : null}
              </li>
            ))}
          </ul>
        </SectionBlock>
      ) : null}

      <footer className="label mt-12 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-5 text-[10px] text-faint">
        <span>Built with Next.js &amp; Payload. Designed and coded by me.</span>
        <span className="hidden print:inline">ademolaoshingbesan.com/resume</span>
      </footer>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* JSON view with light syntax colours and a copy button.               */

function JsonView({ value }: { value: unknown }) {
  const [copied, setCopied] = useState(false);
  const text = JSON.stringify(value, null, 2);

  return (
    <div className="anim-enter relative">
      <button
        type="button"
        onClick={async () => {
          try {
            await navigator.clipboard.writeText(text);
            setCopied(true);
            setTimeout(() => setCopied(false), 1600);
          } catch {}
        }}
        className="label absolute right-3 top-3 rounded-full bg-surface px-3 py-1.5 text-[10px] text-muted ring-1 ring-line hover:text-ink"
      >
        {copied ? "Copied" : "Copy"}
      </button>
      <pre className="whitespace-pre-wrap break-words rounded-2xl bg-ground p-5 pr-16 font-mono text-[12.5px] leading-6">
        <code>
          <Json value={value} indent={0} />
        </code>
      </pre>
    </div>
  );
}

function Json({ value, indent }: { value: unknown; indent: number }): React.ReactNode {
  const pad = "  ".repeat(indent);
  const padIn = "  ".repeat(indent + 1);
  if (value === null || value === undefined) return <span className="text-faint">null</span>;
  if (typeof value === "string") return <span className="text-engineering">&quot;{value}&quot;</span>;
  if (typeof value === "number" || typeof value === "boolean") return <span className="text-design">{String(value)}</span>;
  if (Array.isArray(value)) {
    if (!value.length) return <span className="text-faint">[]</span>;
    return (
      <>
        <span className="text-faint">[</span>
        {"\n"}
        {value.map((v, i) => (
          <span key={i}>
            {padIn}
            <Json value={v} indent={indent + 1} />
            {i < value.length - 1 ? <span className="text-faint">,</span> : null}
            {"\n"}
          </span>
        ))}
        {pad}
        <span className="text-faint">]</span>
      </>
    );
  }
  const entries = Object.entries(value as Record<string, unknown>).filter(([, v]) => v !== undefined);
  return (
    <>
      <span className="text-faint">{"{"}</span>
      {"\n"}
      {entries.map(([k, v], i) => (
        <span key={k}>
          {padIn}
          <span className="text-design">&quot;{k}&quot;</span>
          <span className="text-faint">: </span>
          <Json value={v} indent={indent + 1} />
          {i < entries.length - 1 ? <span className="text-faint">,</span> : null}
          {"\n"}
        </span>
      ))}
      {pad}
      <span className="text-faint">{"}"}</span>
    </>
  );
}
