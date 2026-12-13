import type { Metadata } from "next";

import Link from "next/link";

import { ArrowUpRight } from "@/components/site/icons";
import { JsonLd } from "@/components/site/json-ld";
import { LaneDot } from "@/components/site/identity";
import { PhotoCarousel } from "@/components/site/photo-carousel";
import { RevealScope } from "@/components/site/reveal";
import { ScrollButtons } from "@/components/site/scroll-buttons";
import { StoryText } from "@/components/site/story-text";
import { Testimonials } from "@/components/site/testimonials";
import { getGithubContributionsByYear } from "@/lib/github";
import { aboutPhotoUrls, getAbout, getHome } from "@/lib/payload-queries";
import { DESCRIPTIONS, personJsonLd } from "@/lib/seo";
import { site } from "@/lib/site-data";
import { ContactStrip } from "@/components/site/contact-strip";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "About",
  description: DESCRIPTIONS.about,
  alternates: { canonical: "/about" },
};

function Kicker({ children }: { children: React.ReactNode }) {
  return <p className="label mb-2 text-faint">{children}</p>;
}

function SectionTitle({ id, children, action }: { id: string; children: React.ReactNode; action?: React.ReactNode }) {
  const title = (
    <h2 id={id} className={`${action ? "" : "mb-3 "}text-[20px] font-medium tracking-[-0.01em]`}>
      {children}
    </h2>
  );
  if (!action) return title;
  return (
    <div className="mb-3 flex items-baseline justify-between gap-4">
      {title}
      {action}
    </div>
  );
}

// Experience rows without a Lane set in Payload: guess the dot from the role.
function guessRoleLane(role: string) {
  if (/automation|\bai\b/i.test(role) && /design/i.test(role)) return "both";
  if (/engineer|develop|frontend/i.test(role)) return "engineering";
  return "design";
}

export default async function AboutPage() {
  const [about, home, contributionsByYear] = await Promise.all([
    getAbout(),
    getHome(),
    getGithubContributionsByYear(site.githubUsername),
  ]);
  const totalContributions = contributionsByYear.reduce((sum, y) => sum + y.count, 0);
  const photos = aboutPhotoUrls(about);
  const story = about.storyParagraphs ?? [];
  const stats = about.stats ?? [];
  const experience = about.experience ?? [];
  const certifications = about.certifications ?? [];
  const howIWork = about.howIWork ?? [];
  const testimonials = home.testimonials ?? [];

  return (
    <RevealScope className="space-y-10">
      <JsonLd data={{ "@context": "https://schema.org", "@type": "ProfilePage", mainEntity: personJsonLd() }} />
      {/* Story + photos: a short, personal "why", not a CV. */}
      <section className="anim-enter grid gap-8 min-[1181px]:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)]" aria-labelledby="story-heading">
        <div>
          <h2 id="story-heading" className="text-[16px] font-medium">
            Why <span className="text-design">Design</span> and <span className="text-engineering">Engineering</span>?
          </h2>
          <div className="mt-7 space-y-7 text-[16px] leading-[26px] text-ink/85">
            {story.map((item, i) => (
              <p key={i}>
                <StoryText text={item.paragraph} />
              </p>
            ))}
            {about.closingParagraph ? (
              <p>
                <StoryText text={about.closingParagraph} />
              </p>
            ) : null}
          </div>
        </div>
        <div className="min-[1181px]:sticky min-[1181px]:top-8 min-[1181px]:self-start">
          <PhotoCarousel photos={photos} name={site.name} />
        </div>
      </section>

      {stats.length ? (
        <section aria-label="In numbers" className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label} data-reveal="pop" className="rounded-2xl bg-ground p-4">
              <p className="tabular text-[32px] font-medium leading-none tracking-[-0.02em]">{s.value}</p>
              <p className="mt-2 text-muted">{s.label}</p>
            </div>
          ))}
        </section>
      ) : null}

      {/* Experience: company · role · years */}
      {experience.length ? (
        <section data-reveal="soft" aria-labelledby="exp-heading">
          <Kicker>Work</Kicker>
          <SectionTitle
            id="exp-heading"
            action={
              <Link
                href="/resume"
                className="group label inline-flex shrink-0 items-center gap-2 rounded-full bg-ground py-1 pl-3 pr-1 text-[12px] text-ink transition-colors hover:bg-line"
              >
                Full résumé
                <span className="grid h-6 w-6 place-items-center rounded-full bg-ink text-on-ink">
                  <ArrowUpRight className="h-3 w-3 transition-transform duration-300 ease-spring group-hover-fine:-translate-y-px group-hover-fine:translate-x-px" />
                </span>
              </Link>
            }
          >
            Experience
          </SectionTitle>
          <ul className="divide-y divide-line border-y border-line">
            {experience.map((job) => (
              <li
                key={`${job.role}-${job.company}`}
                className="grid grid-cols-[minmax(0,1fr)_auto] items-baseline gap-x-6 gap-y-1 py-3.5 sm:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)_128px]"
              >
                <span className="font-medium">{job.company}</span>
                <span className="col-span-2 row-start-2 inline-flex items-baseline gap-2 text-muted sm:col-span-1 sm:row-start-auto">
                  <span className="inline-flex w-2.5 shrink-0 translate-y-[-2px]">
                    <LaneDot lane={job.lane ?? guessRoleLane(job.role)} />
                  </span>
                  {job.role}
                </span>
                <span className="tabular col-start-2 row-start-1 whitespace-nowrap text-right text-faint sm:col-start-auto sm:row-start-auto">{job.period}</span>
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      {/* GitHub: between Experience and certifications */}
      <section data-reveal="soft" aria-labelledby="gh-heading" className="rounded-2xl bg-ground p-5" data-lane="engineering">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <Kicker>Engineering, in public</Kicker>
            <h2 id="gh-heading" className="text-[20px] font-medium tracking-[-0.01em]">
              <span className="tabular text-mode">{totalContributions.toLocaleString()}</span> GitHub contributions
              <span className="text-muted"> across {contributionsByYear.length} years</span>
            </h2>
          </div>
          <a href={`https://github.com/${site.githubUsername}`} target="_blank" rel="noopener noreferrer" className="mono-link inline-flex items-center gap-1">
            @{site.githubUsername} <ArrowUpRight className="h-3 w-3" />
          </a>
        </div>
        <div className="mt-4 overflow-x-auto">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={`https://ghchart.rshah.org/0a7f57/${site.githubUsername}`}
            alt={`${site.githubUsername}'s GitHub contribution graph`}
            className="h-auto w-full min-w-[640px]"
            loading="lazy"
          />
        </div>
      </section>

      {/* Bootcamps & certifications: plain rows, matching Experience */}
      {certifications.length ? (
        <section data-reveal="soft" aria-labelledby="cert-heading">
          <Kicker>Always learning</Kicker>
          <SectionTitle id="cert-heading">Bootcamps &amp; certifications</SectionTitle>
          <ul className="divide-y divide-line border-y border-line">
            {certifications.map((cert) => (
              <li
                key={cert.title}
                className="grid grid-cols-[minmax(0,1fr)_auto] items-baseline gap-x-6 gap-y-1 py-3.5 sm:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)_128px]"
              >
                <span className="font-medium">{cert.title}</span>
                <span className="col-span-2 row-start-2 text-muted sm:col-span-1 sm:row-start-auto">{cert.issuer}</span>
                <span className="tabular col-start-2 row-start-1 whitespace-nowrap text-right text-faint sm:col-start-auto sm:row-start-auto">
                  {cert.date?.match(/\d{4}/)?.[0] ?? cert.date}
                </span>
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      {/* How I work */}
      {howIWork.length ? (
        <section aria-labelledby="how-heading">
          <Kicker>Principles</Kicker>
          <SectionTitle id="how-heading">How I work</SectionTitle>
          <div className="grid gap-3 sm:grid-cols-2 min-[1181px]:grid-cols-3">
            {howIWork.map((item, i) => (
              <div key={item.title} data-reveal="pop" className="rounded-2xl bg-ground p-5">
                <span className="label tabular text-faint">{String(i + 1).padStart(2, "0")}</span>
                <p className="mt-6 text-[17px] font-medium leading-snug">{item.title}</p>
                {item.description ? <p className="mt-2 leading-5 text-muted">{item.description}</p> : null}
              </div>
            ))}
          </div>
        </section>
      ) : null}

      {/* Testimonials: one featured quote at a time */}
      {testimonials.length ? (
        <section data-reveal="soft" aria-labelledby="kind-heading">
          <Kicker>Kind words</Kicker>
          <SectionTitle id="kind-heading">What people say</SectionTitle>
          <Testimonials items={testimonials} />
        </section>
      ) : null}

      <div data-reveal="soft">
        <ContactStrip heading="Want to work together?" line="Or just say hello. Email is the quickest way to reach me, and I'm on LinkedIn and GitHub too." />
      </div>

      <ScrollButtons />
    </RevealScope>
  );
}
