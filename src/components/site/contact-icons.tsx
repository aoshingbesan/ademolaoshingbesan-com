import { GitHubIcon, LinkedInIcon, MailIcon } from "@/components/site/icons";
import { site } from "@/lib/site-data";

const CONTACTS = [
  { label: "Email", href: `mailto:${site.email}`, icon: <MailIcon className="h-[18px] w-[18px]" /> },
  { label: "LinkedIn", href: site.links.linkedin, icon: <LinkedInIcon className="h-[17px] w-[17px]" /> },
  { label: "GitHub", href: `https://github.com/${site.githubUsername}`, icon: <GitHubIcon className="h-[17px] w-[17px]" /> },
];

/** Email, LinkedIn and GitHub as small icon buttons. */
export function ContactIcons({ className = "" }: { className?: string }) {
  return (
    <ul className={`flex items-center gap-0.5 text-muted ${className}`} aria-label="Contact">
      {CONTACTS.map((c) => {
        const mail = c.href.startsWith("mailto:");
        return (
          <li key={c.label}>
            <a
              href={c.href}
              aria-label={c.label}
              target={mail ? undefined : "_blank"}
              rel={mail ? undefined : "noopener noreferrer"}
              className="grid h-8 w-8 place-items-center rounded-full transition-colors hover:bg-ground hover:text-ink"
            >
              {c.icon}
            </a>
          </li>
        );
      })}
    </ul>
  );
}
