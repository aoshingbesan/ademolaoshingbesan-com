import { SiteNav } from "@/components/nav";
import { SiteFooter } from "@/components/footer";
import { getAbout, aboutPhotoUrls } from "@/lib/payload-queries";
import { site } from "@/lib/site-data";
import { getGithubContributionsByYear } from "@/lib/github";

export const revalidate = 60;

export default async function AboutPage() {
  const [about, contributionsByYear] = await Promise.all([
    getAbout(),
    getGithubContributionsByYear(site.githubUsername),
  ]);
  const totalContributions = contributionsByYear.reduce((sum, y) => sum + y.count, 0);

  const stats = about.stats ?? [];
  const photoUrls = aboutPhotoUrls(about);
  const photoPlaceholderCount = about.photoPlaceholderCount ?? 6;
  const storyParagraphs = about.storyParagraphs ?? [];
  const experience = about.experience ?? [];
  const howIWork = about.howIWork ?? [];
  const skills = about.skills ?? [];
  const certifications = about.certifications ?? [];

  return (
    <div className="flex flex-1 flex-col bg-white">
      <SiteNav />

      {/* Hero */}
      <section className="px-6 py-16 sm:px-10 sm:py-20">
        <div className="mx-auto max-w-3xl">
          <p className="text-lg leading-8 text-zinc-900 sm:text-xl sm:leading-9">
            {about.heroBio}
          </p>
          <p className="mt-6 text-lg text-zinc-500">
            <span className="font-semibold text-zinc-900">Currently:</span>{" "}
            {about.currently}
          </p>

          <div className="mt-10 grid grid-cols-2 gap-x-6 gap-y-8 sm:grid-cols-4">
            {stats.map((stat) => (
              <div key={stat.label}>
                <p className="text-3xl font-medium text-zinc-900">{stat.value}</p>
                <p className="mt-1 text-xs font-medium uppercase tracking-wide text-zinc-400">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Photo strip — infinite auto-scroll, bigger tiles, placeholders until real photos are supplied */}
      <section className="overflow-hidden bg-white py-14">
        <div className="[mask-image:linear-gradient(to_right,transparent,black_5%,black_95%,transparent)]">
          <div className="flex w-max animate-[marquee_42s_linear_infinite] gap-2 motion-reduce:animate-none">
            {photoUrls.length
              ? [...photoUrls, ...photoUrls].map((url, i) => (
                  <div
                    key={i}
                    className="aspect-[4/3] w-[520px] shrink-0 overflow-hidden rounded-2xl bg-zinc-50"
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={url} alt="" className="h-full w-full object-cover" />
                  </div>
                ))
              : Array.from({ length: photoPlaceholderCount * 2 }).map((_, i) => (
                  <div
                    key={i}
                    className="flex aspect-[4/3] w-[520px] shrink-0 items-center justify-center rounded-2xl border border-dashed border-zinc-300 bg-zinc-50 text-sm text-zinc-400"
                  >
                    Photo — TBD
                  </div>
                ))}
          </div>
        </div>
      </section>

      {/* The story */}
      <section className="px-6 py-16 sm:px-10 sm:py-20">
        <div className="mx-auto max-w-3xl">
          {storyParagraphs.map((item, i) => (
            <p
              key={i}
              className={`text-lg leading-8 text-zinc-500 ${i > 0 ? "mt-5" : ""}`}
            >
              {item.paragraph}
            </p>
          ))}
          <p className="mt-5 text-lg leading-8 text-zinc-500">{about.closingParagraph}</p>

          {/* GitHub contribution graph */}
          <h2 className="mt-16 text-2xl font-medium text-zinc-900">GitHub</h2>

          <div className="mt-6 flex flex-wrap items-baseline gap-x-10 gap-y-4">
            <div>
              <p className="text-3xl font-medium text-zinc-900">
                {totalContributions.toLocaleString()}
              </p>
              <p className="mt-1 text-xs font-medium uppercase tracking-wide text-zinc-400">
                Total contributions
              </p>
            </div>
            <div className="flex flex-wrap gap-x-6 gap-y-1">
              {contributionsByYear.map(({ year, count }) => (
                <p key={year} className="text-sm text-zinc-500">
                  {year} <span className="font-medium text-zinc-900">{count.toLocaleString()}</span>
                </p>
              ))}
            </div>
          </div>

          <div className="mt-8 overflow-x-auto">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={`https://ghchart.rshah.org/4f46e5/${site.githubUsername}`}
              alt={`${site.githubUsername}'s GitHub contribution graph`}
              className="h-auto w-full min-w-[640px]"
            />
          </div>
          <div>
            <a
              href={`https://github.com/${site.githubUsername}`}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-block text-sm font-medium text-zinc-900 underline decoration-zinc-300 underline-offset-4 transition-colors hover:decoration-zinc-900"
            >
              @{site.githubUsername} on GitHub →
            </a>
          </div>

          {/* Experience */}
          <h2 className="mt-16 text-2xl font-medium text-zinc-900">
            Experience
          </h2>
          <ul className="mt-6 divide-y divide-zinc-100">
            {experience.map((job) => (
              <li
                key={`${job.role}-${job.company}`}
                className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 py-4 first:pt-0"
              >
                <div>
                  <p className="text-base font-semibold text-zinc-900">{job.role}</p>
                  <p className="text-sm text-zinc-500">{job.company}</p>
                </div>
                <span className="shrink-0 text-sm text-zinc-400">{job.period}</span>
              </li>
            ))}
          </ul>

          {/* How I work — numbered panel */}
          <h2 className="mt-16 text-2xl font-medium text-zinc-900">How I Work</h2>
          <div className="mt-6 overflow-hidden rounded-3xl border border-zinc-200">
            {howIWork.map((item, i) => (
              <div
                key={item.title}
                className="flex flex-col gap-2 border-b border-zinc-200 p-6 last:border-b-0 sm:flex-row sm:gap-8 sm:p-8"
              >
                <span className="shrink-0 font-mono text-sm text-zinc-300">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div>
                  <p className="text-base font-semibold text-zinc-900">
                    {item.title}
                  </p>
                  <p className="mt-1.5 text-sm leading-6 text-zinc-500">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Skills — tags */}
          <h2 className="mt-16 text-2xl font-medium text-zinc-900">Skills</h2>
          <div className="mt-6 flex flex-wrap gap-2">
            {skills.map((item) => (
              <span
                key={item.skill}
                className="rounded-full border border-zinc-200 px-3.5 py-1.5 text-sm text-zinc-600"
              >
                {item.skill}
              </span>
            ))}
          </div>

          {/* Bootcamps and Certifications — list, same pattern as Experience */}
          <h2 className="mt-16 text-2xl font-medium text-zinc-900">
            Bootcamps and Certifications
          </h2>
          <ul className="mt-6 divide-y divide-zinc-100">
            {certifications.map((cert) => (
              <li
                key={cert.title}
                className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 py-4 first:pt-0"
              >
                <div>
                  <p className="text-base font-semibold text-zinc-900">{cert.title}</p>
                  <p className="text-sm text-zinc-500">{cert.issuer}</p>
                </div>
                <span className="shrink-0 text-sm text-zinc-400">{cert.date}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}
