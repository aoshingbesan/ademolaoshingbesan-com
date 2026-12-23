"use client";

import { useEffect, useState } from "react";

import { ArrowUpRight, GitHubIcon, LinkedInIcon, MailIcon } from "@/components/site/icons";
import { site } from "@/lib/site-data";

/** A closing "say hi" card for the end of a page (About, case studies). */
export function ContactStrip({
  heading = "Like what you see?",
  line = "Let's talk about this work, or something new. Email is the quickest way to reach me.",
}: {
  heading?: string;
  line?: string;
}) {
  return (
    <aside
      aria-labelledby="say-hi-heading"
      className="say-hi relative mb-16 overflow-hidden rounded-[22px] bg-ground p-6 @min-[34rem]:p-8"
    >
      {/* Soft violet → green glow in the corner (decorative). */}
      <span className="say-hi-glow pointer-events-none absolute -right-20 -top-24 h-52 w-52 rounded-full @min-[34rem]:-right-24 @min-[34rem]:-top-28 @min-[34rem]:h-72 @min-[34rem]:w-72" aria-hidden />

      <div className="relative">
        <p className="label flex items-center gap-2 text-faint">
          <span className="flex gap-1" aria-hidden>
            <span className="h-1.5 w-1.5 rounded-full bg-design" />
            <span className="h-1.5 w-1.5 rounded-full bg-engineering" />
          </span>
          Say hi
        </p>
        <h2 id="say-hi-heading" className="mt-3 text-[clamp(22px,3.4cqw,28px)] font-semibold leading-tight tracking-[-0.02em]">
          {heading}
        </h2>
        <p className="mt-2 max-w-[52ch] text-[15px] leading-6 text-muted">{line}</p>

        <div className="mt-6 flex flex-wrap items-center gap-2.5">
          <a
            href={`mailto:${site.email}`}
            className="group inline-flex h-11 items-center gap-2.5 rounded-full bg-ink pl-4 pr-1.5 text-[15px] font-medium text-on-ink transition-transform duration-300 ease-spring hover-fine:-translate-y-0.5"
          >
            <MailIcon className="h-[17px] w-[17px]" />
            Email me
            <span className="grid h-8 w-8 place-items-center rounded-full bg-on-ink/15">
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 ease-spring group-hover-fine:-translate-y-px group-hover-fine:translate-x-px" />
            </span>
          </a>
          <CopyEmail />
          <span className="mx-1 hidden h-6 w-px bg-line @min-[30rem]:block" aria-hidden />
          <a
            href={site.links.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn (opens in a new tab)"
            className="grid h-11 w-11 place-items-center rounded-full bg-surface text-muted shadow-[inset_0_0_0_1px_var(--line)] transition-colors hover:text-ink"
          >
            <LinkedInIcon className="h-[17px] w-[17px]" />
          </a>
          <a
            href={`https://github.com/${site.githubUsername}`}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub (opens in a new tab)"
            className="grid h-11 w-11 place-items-center rounded-full bg-surface text-muted shadow-[inset_0_0_0_1px_var(--line)] transition-colors hover:text-ink"
          >
            <GitHubIcon className="h-[17px] w-[17px]" />
          </a>
        </div>
      </div>
    </aside>
  );
}

/** Copies the email address, for people without a mail app set up. */
function CopyEmail() {
  const [copied, setCopied] = useState(false);
  useEffect(() => {
    if (!copied) return;
    const t = setTimeout(() => setCopied(false), 1800);
    return () => clearTimeout(t);
  }, [copied]);

  return (
    <button
      type="button"
      data-track="contact_clicked"
      data-track-channel="email_copy"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(site.email);
          setCopied(true);
        } catch {
          window.location.href = `mailto:${site.email}`;
        }
      }}
      className="label inline-flex h-11 items-center gap-2 rounded-full bg-surface px-4 text-[12px] text-ink shadow-[inset_0_0_0_1px_var(--line)] transition-colors hover:bg-line/60"
    >
      <span aria-live="polite">{copied ? "Copied ✓" : "Copy email"}</span>
    </button>
  );
}
