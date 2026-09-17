"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { site } from "@/lib/site-data";
import { LiveTime } from "@/components/local-clock";

const NAV_ITEMS = [
  { label: "home", href: "/" },
  { label: "about", href: "/about" },
  { label: "projects", href: "/projects" },
  { label: "experiments", href: "/experiments" },
  { label: "visuals", href: "/visuals" },
];

function GithubIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden>
      <path d="M12 0C5.37 0 0 5.37 0 12c0 5.3 3.438 9.8 8.205 11.387.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61-.546-1.385-1.333-1.754-1.333-1.754-1.089-.744.083-.729.083-.729 1.205.084 1.84 1.238 1.84 1.238 1.07 1.834 2.809 1.304 3.495.997.108-.775.418-1.305.762-1.605-2.665-.305-5.467-1.334-5.467-5.93 0-1.31.468-2.38 1.235-3.221-.123-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23a11.5 11.5 0 0 1 3.003-.404c1.02.005 2.047.138 3.003.404 2.29-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.12 3.176.77.84 1.233 1.911 1.233 3.221 0 4.609-2.807 5.62-5.479 5.921.43.372.823 1.102.823 2.222 0 1.604-.014 2.896-.014 3.286 0 .32.216.694.825.576C20.565 21.795 24 17.298 24 12c0-6.63-5.37-12-12-12z" />
    </svg>
  );
}

function LinkedinIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden>
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  );
}

function DribbbleIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      className={className}
      aria-hidden
    >
      <circle cx="12" cy="12" r="10" />
      <path d="M5.5 7.5c3 2 12 2.5 15.5 1" />
      <path d="M3 14c4-1 14-1 18 3" />
      <path d="M9 3c3 4 5 12 4 18" />
    </svg>
  );
}

function MailIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden
    >
      <rect x="2" y="4" width="20" height="16" rx="2.5" />
      <path d="m3 6 9 6 9-6" />
    </svg>
  );
}

export function SiteNav() {
  const pathname = usePathname();

  return (
    <nav className="px-6 py-6 sm:px-10">
      <div className="relative mx-auto flex max-w-5xl items-center justify-between">
        <div className="hidden items-center gap-5 font-mono text-sm sm:flex sm:gap-7">
          {NAV_ITEMS.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={
                  active
                    ? "font-medium text-zinc-900"
                    : "text-zinc-400 transition-colors hover:text-zinc-600"
                }
              >
                /{item.label}
              </Link>
            );
          })}
        </div>

        <LiveTime className="absolute left-1/2 hidden -translate-x-1/2 font-mono text-sm text-zinc-400 sm:block" />

        <div className="flex items-center gap-4">
          <Link
            href="/"
            aria-label="Home"
            className="flex h-5 w-5 items-center justify-center rounded-[5px] bg-zinc-900 font-mono text-[9px] font-medium text-white"
          >
            AO
          </Link>
          <a
            href={`mailto:${site.email}`}
            aria-label="Email"
            className="text-zinc-400 transition-colors hover:text-zinc-900"
          >
            <MailIcon />
          </a>
          <a
            href={site.links.dribbble}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Dribbble"
            className="text-zinc-400 transition-colors hover:text-zinc-900"
          >
            <DribbbleIcon />
          </a>
          <a
            href={site.links.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="text-zinc-400 transition-colors hover:text-zinc-900"
          >
            <LinkedinIcon />
          </a>
          <a
            href={`https://github.com/${site.githubUsername}`}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="text-zinc-400 transition-colors hover:text-zinc-900"
          >
            <GithubIcon />
          </a>
        </div>
      </div>
    </nav>
  );
}
