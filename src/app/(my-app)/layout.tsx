import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Suspense } from "react";
import { Geist, Geist_Mono } from "next/font/google";

import { ChatProvider } from "@/components/site/chat/chat-context";
import { FloatingChatLauncher } from "@/components/site/chat/chat-launcher";
import { ChatPanel } from "@/components/site/chat/chat-panel";
import { MobileNav } from "@/components/site/mobile-nav";
import { SideNav } from "@/components/site/side-nav";
import { ThemeToggle } from "@/components/site/theme-toggle";
import { getProjectSummaries } from "@/lib/payload-queries";
import { DESCRIPTIONS, SITE_URL } from "@/lib/seo";
import { site } from "@/lib/site-data";
import "./globals.css";

// Type: Geist for everything (voice, content and titles), Geist Mono for
// labels and navigation. See REFERENCE_ANALYSIS.md §4 and §12.
const geist = Geist({ variable: "--font-geist", subsets: ["latin"] });
const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const description = DESCRIPTIONS.home;

// Each page sets its own canonical URL (alternates.canonical), so filtered
// views like /?lane=design or ?view=show count as the main page.
export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Ademola Oshingbesan",
    template: "%s · Ademola Oshingbesan",
  },
  description,
  authors: [{ name: "Ademola Oshingbesan", url: SITE_URL }],
  creator: "Ademola Oshingbesan",
  openGraph: {
    siteName: "Ademola Oshingbesan",
    type: "website",
    locale: "en_GB",
  },
  twitter: { card: "summary_large_image" },
};

// The app shell (REFERENCE_ANALYSIS.md §3): a sticky identity column on the
// left whose nav never remounts, and the work panel on the right under a
// fixed rounded frame. Each route fills the left column through the @aside
// parallel-route slot and the right panel through children.
export default async function RootLayout({
  children,
  aside,
}: {
  children: ReactNode;
  aside: ReactNode;
}) {
  const projects = await getProjectSummaries();

  return (
    <html
      lang="en"
      className={`${geist.variable} ${geistMono.variable} antialiased`}
      suppressHydrationWarning
    >
      <head>
        {/* Set the theme before first paint: saved choice, else the device setting. */}
        <script
          dangerouslySetInnerHTML={{
            __html:
              "try{var t=localStorage.getItem('theme');if(t!=='light'&&t!=='dark')t=matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light';document.documentElement.dataset.theme=t}catch(e){}",
          }}
        />
      </head>
      <body>
        <ChatProvider>
          <a
            href="#main"
            className="label fixed left-3 top-3 z-[70] -translate-y-20 rounded-full bg-ink px-4 py-2 text-on-ink focus:translate-y-0"
          >
            Skip to content
          </a>

          <Suspense>
            <MobileNav projects={projects} email={site.email} />
          </Suspense>

          <div className="app">
            <aside className="side" aria-label="About Ademola">
              <div className="max-[960px]:hidden">
                <Suspense
                  fallback={<div className="lnav rounded-full bg-surface" />}
                >
                  <SideNav projects={projects} />
                </Suspense>
              </div>
              {aside}
            </aside>

            <main id="main" className="work anim-rise [--d:400ms]">
              {children}
            </main>

            <div className="work-frame" aria-hidden />
          </div>

          <ThemeToggle />

          <FloatingChatLauncher />
          <ChatPanel />
        </ChatProvider>
      </body>
    </html>
  );
}
