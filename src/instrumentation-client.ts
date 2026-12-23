// Runs once in the browser before the app is interactive (Next.js convention).
// Starts PostHog: cookieless (no banner needed), no session recordings, no
// autocapture. Pageviews are sent on every client-side route change.
// Does nothing without NEXT_PUBLIC_POSTHOG_KEY, on localhost, or in the Payload admin.
import { initBotId } from "botid/client/core";
import posthog from "posthog-js";
import { eventForClick } from "@/lib/analytics";

// Vercel BotID: invisibly proves chat requests come from a real browser on
// this site, so scripts can't spend the Claude budget (see /api/chat).
initBotId({ protect: [{ path: "/api/chat", method: "POST" }] });

// Trimmed: a pasted value can carry a stray tab or space.
const key = process.env.NEXT_PUBLIC_POSTHOG_KEY?.trim();
const host = process.env.NEXT_PUBLIC_POSTHOG_HOST?.trim() || "https://us.i.posthog.com";
const isAdmin = () => location.pathname.startsWith("/admin");
const isLocal = /^(localhost|127\.0\.0\.1|\[::1\])$/.test(location.hostname);

if (key && !isLocal && !isAdmin()) {
  try {
    posthog.init(key, {
      // Sent through this site (/ingest, see next.config.ts) so ad-blockers drop less.
      api_host: "/ingest",
      ui_host: host.includes("eu.") ? "https://eu.posthog.com" : "https://us.posthog.com",
      defaults: "2026-08-30",
      cookieless_mode: "always",
      person_profiles: "never",
      autocapture: false,
      capture_dead_clicks: false,
      capture_exceptions: false,
      capture_performance: false,
      disable_session_recording: true,
      disable_surveys: true,
      before_send: (event) => (isAdmin() ? null : event),
    });

    document.addEventListener(
      "click",
      (e) => {
        if (!(e.target instanceof Element)) return;
        const hit = eventForClick(e.target, new URL(location.href));
        if (hit) posthog.capture(hit.event, hit.props);
      },
      { capture: true },
    );
  } catch {
    // Analytics must never break the site.
  }
}
