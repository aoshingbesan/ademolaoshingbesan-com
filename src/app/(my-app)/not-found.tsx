import type { Metadata } from "next";

import { PillLink } from "@/components/site/pill-link";

// Shown for unknown addresses (via [...missing]) and missing case studies.
// The side column falls back to @aside/default.tsx.
export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <section className="anim-enter flex min-h-[60vh] flex-col justify-center py-16" aria-labelledby="nf-title">
      <p className="label text-faint">Error 404</p>
      <h1 id="nf-title" className="mt-3 text-[clamp(34px,6cqw,56px)] font-semibold leading-[1.05] tracking-[-0.035em]">
        This page wandered off.
      </h1>
      <p className="mt-4 max-w-[46ch] text-[16px] leading-7 text-muted">
        The link may be old, or the address has a typo. Here are a few places that do exist:
      </p>
      <ul className="mt-8 flex flex-wrap items-center gap-3 text-[15px]">
        <li>
          <PillLink href="/">All work</PillLink>
        </li>
        <li>
          <PillLink href="/about">About me</PillLink>
        </li>
        <li>
          <PillLink href="/resume">Résumé</PillLink>
        </li>
        <li>
          <PillLink href="/playground">Playground</PillLink>
        </li>
      </ul>
    </section>
  );
}
