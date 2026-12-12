// Analytics (PostHog, cookieless). Nothing here runs unless
// NEXT_PUBLIC_POSTHOG_KEY is set, so local dev and builds without a key send nothing.
//
// Most events come from one place: `eventForClick` reads the link or button that
// was clicked and names the event, so components don't each need tracking code.
// For one-off events, add `data-track="event_name"` (plus `data-track-<prop>`
// attributes) to the element, or call `track()` from client code.
import posthog from "posthog-js";

type Props = Record<string, string | number | boolean | undefined>;

export function track(event: string, props?: Props) {
  if (!posthog.__loaded) return;
  posthog.capture(event, props);
}

/** "/projects/lindy" → "lindy". */
function projectSlug(path: string): string | undefined {
  return /^\/projects\/([^/?#]+)/.exec(path)?.[1];
}

/** Where on the site a click came from, for the `from` property. */
function pageName(path: string): string {
  if (path === "/") return "home";
  if (path.startsWith("/projects/")) return "case_study";
  return path.slice(1).split("/")[0] || "home";
}

/** Turns a click into an analytics event, or null if it isn't one we track. */
export function eventForClick(target: Element, here: URL): { event: string; props: Props } | null {
  const page = here.pathname;

  // Explicit opt-in: data-track="event" data-track-foo="bar".
  const tagged = target.closest<HTMLElement>("[data-track]");
  if (tagged) {
    const props: Props = { page };
    for (const [k, v] of Object.entries(tagged.dataset)) {
      if (k.startsWith("track") && k !== "track") {
        props[k.slice(5, 6).toLowerCase() + k.slice(6)] = v;
      }
    }
    return { event: tagged.dataset.track!, props };
  }

  // Home characters are lane-filter buttons.
  const char = target.closest<HTMLElement>("button[data-char]");
  if (char && page === "/") {
    const lane = char.dataset.state === "open" ? "all" : char.dataset.char;
    return { event: "lane_filter_changed", props: { lane, via: "character" } };
  }

  if (target.closest(".chat-float")) return { event: "chat_opened", props: { page } };

  const a = target.closest<HTMLAnchorElement>("a[href]");
  if (!a) return null;
  const href = a.getAttribute("href") ?? "";

  if (href.startsWith("mailto:")) return { event: "contact_clicked", props: { channel: "email", page } };

  let url: URL;
  try {
    url = new URL(href, here);
  } catch {
    return null;
  }

  if (url.origin !== here.origin) {
    if (/(^|\.)linkedin\.com$/.test(url.hostname)) return { event: "contact_clicked", props: { channel: "linkedin", page } };
    if (/(^|\.)github\.com$/.test(url.hostname)) return { event: "contact_clicked", props: { channel: "github", page } };
    // A project's live site, from its card on Home or from the case study.
    const card = a.closest<HTMLElement>(".pcard");
    if (card || page.startsWith("/projects/")) {
      return {
        event: "live_site_clicked",
        props: { slug: projectSlug(page), site: url.hostname, from: pageName(page) },
      };
    }
    return { event: "outbound_link_clicked", props: { site: url.hostname, page } };
  }

  const path = url.pathname;
  const slug = projectSlug(path);
  if (slug && path === page) {
    return { event: "case_view_switched", props: { slug, view: url.searchParams.get("view") === "show" ? "show" : "tell" } };
  }
  if (slug) {
    const from = page.startsWith("/projects/") ? "up_next" : pageName(page);
    return { event: "case_study_opened", props: { slug, from } };
  }
  if (path === "/" && (url.searchParams.has("lane") || (page === "/" && !a.closest(".mnav-sheet")))) {
    const via = a.closest(".kw") ? "bio_link" : "tab";
    return { event: "lane_filter_changed", props: { lane: url.searchParams.get("lane") ?? "all", via } };
  }
  if (path === "/playground" && page === "/playground") {
    return { event: "playground_filter_changed", props: { filter: url.searchParams.get("type") ?? "all" } };
  }
  if (path === "/resume" && page !== "/resume") return { event: "resume_opened", props: { from: pageName(page) } };
  return null;
}
