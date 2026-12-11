import { Characters } from "@/components/site/characters";
import { GitHubIcon, LinkedInIcon, MailIcon } from "@/components/site/icons";
import { NameBlock, SideBody, SideCard } from "@/components/site/identity";
import { PrintButton } from "@/components/site/resume-view";
import { getAbout, getProjects, getResume } from "@/lib/payload-queries";
import { buildResume, resumeSections } from "@/lib/resume";
import { site } from "@/lib/site-data";

export const revalidate = 60;

// Résumé's identity column: what's on the page, Save as PDF, contact.

export default async function ResumeAside() {
  const [resume, about, projects] = await Promise.all([getResume(), getAbout(), getProjects()]);
  const sections = resumeSections(buildResume(resume, about, projects));

  return (
    <SideBody>
      <NameBlock
        title="Résumé"
        subtitle={
          <span className="label inline-flex items-center gap-2 [@media(max-height:760px)_and_(min-width:961px)]:hidden">
            <span className="text-design">Design</span>
            <span className="h-3 w-px bg-line" aria-hidden />
            <span className="text-engineering">Engineering</span>
          </span>
        }
      />
      <Characters mode="watch" />

      <SideCard className="flex flex-col flex-[2.2_1_auto]! min-h-[300px] max-[960px]:min-h-0">
        <p className="label mb-3 text-faint max-[960px]:hidden">On this page</p>
        <ol className="space-y-1 text-[15px] max-[960px]:hidden [@media(max-height:760px)_and_(min-width:961px)]:space-y-0">
          {sections.map((s, i) => (
            <li key={s.id}>
              <a href={`#${s.id}`} className="group flex items-baseline gap-3 py-0.5">
                <span className="label tabular w-5 text-[11px] text-faint">{String(i + 1).padStart(2, "0")}</span>
                <span className="text-muted transition-colors group-hover:text-ink">{s.title}</span>
              </a>
            </li>
          ))}
        </ol>

        <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-6 max-[960px]:pt-0">
          <PrintButton />
          <ul className="flex items-center gap-1 text-muted" aria-label="Contact">
            {[
              { label: "Email", href: `mailto:${site.email}`, icon: <MailIcon className="h-[18px] w-[18px]" /> },
              { label: "LinkedIn", href: site.links.linkedin, icon: <LinkedInIcon className="h-[17px] w-[17px]" /> },
              { label: "GitHub", href: `https://github.com/${site.githubUsername}`, icon: <GitHubIcon className="h-[17px] w-[17px]" /> },
            ].map((c) => (
              <li key={c.label}>
                <a
                  href={c.href}
                  aria-label={c.label}
                  target={c.href.startsWith("mailto:") ? undefined : "_blank"}
                  rel={c.href.startsWith("mailto:") ? undefined : "noopener noreferrer"}
                  className="grid h-8 w-8 place-items-center rounded-full transition-colors hover:bg-ground hover:text-ink"
                >
                  {c.icon}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </SideCard>
    </SideBody>
  );
}
