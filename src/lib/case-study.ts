import { mediaAspect, mediaImageUrl, type PayloadProject } from "@/lib/payload-queries";
import { SHOW_VIEW } from "@/lib/show-view";

type Block = NonNullable<PayloadProject["content"]>[number];

export type Chapter = {
  id: string;
  kicker?: string | null;
  title?: string | null;
  body?: Extract<Block, { blockType: "textSection" }>["body"];
  // What follows the opening text, in order: stat rows, options, image blocks
  // whose Placement is "In the story" or "Both", and Text Sections with no
  // label, which continue the chapter instead of starting a new one.
  media: (Exclude<Block, { blockType: "textSection" }> | Continuation)[];
};

// A Text Section with no eyebrow label, shown inside the chapter before it,
// so text can carry on after an image or an options block.
export type Continuation = {
  blockType: "continuation";
  heading?: string | null;
  body?: Chapter["body"];
};

type ImageBlock = Extract<Block, { blockType: "image" | "imageGrid" }>;
// With the Show view off, every image sits in the story.
const inStory = (b: ImageBlock) => !SHOW_VIEW || b.placement === "story" || b.placement === "both";
// Unset counts as Show, so blocks saved before Placement existed stay in the gallery.
const inShow = (b: ImageBlock) => !b.placement || b.placement === "show" || b.placement === "both";

// Tell / Show. Tell is the story: Text Sections and Stat Rows. Show is the
// designs: every Image and Image Grid block, in order. A case study gets the
// Tell | Show switch only when it has at least one design to show.
export type ShowItem = {
  id: string;
  url: string;
  title?: string | null;
  caption?: string | null;
  // Full-width: single Image blocks and 1-column Image Grids. Otherwise the
  // item sits in the two-column gallery.
  wide: boolean;
  aspect: number;
};

function slugify(value: string) {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

// A Text Section labelled "TL;DR" (also "TLDR") isn't a chapter: it's the
// case study's summary, shown at the top of the page with full formatting.
const isTldr = (eyebrow?: string | null) => /^\s*tl;?\s*dr\s*$/i.test(eyebrow ?? "");

// Group the flat Payload blocks into chapter cards: each labelled Text Section
// opens a new chapter; an unlabelled one continues the chapter before it. Shared by the case page and its side-card TOC, so the anchor
// ids always match. The TL;DR section, and any stats or images right after
// it, are returned separately.
function parseChapters(project: PayloadProject): { chapters: Chapter[]; tldr: Chapter | null } {
  const chapters: Chapter[] = [];
  let tldr: Chapter | null = null;
  let current: Chapter | null = null;
  const seen = new Map<string, number>();
  for (const block of project.content ?? []) {
    if (block.blockType === "textSection") {
      if (!tldr && isTldr(block.eyebrow)) {
        tldr = { id: "tldr", kicker: "TL;DR", title: block.heading, body: block.body, media: [] };
        current = tldr;
        continue;
      }
      if (current && !block.eyebrow?.trim()) {
        current.media.push({ blockType: "continuation", heading: block.heading, body: block.body });
        continue;
      }
      const base = slugify(block.eyebrow || block.heading || "section") || "section";
      const n = seen.get(base) ?? 0;
      seen.set(base, n + 1);
      current = {
        id: n ? `${base}-${n}` : base,
        kicker: block.eyebrow,
        title: block.heading,
        body: block.body,
        media: [],
      };
      chapters.push(current);
    } else if (block.blockType === "statRow" || block.blockType === "options" || inStory(block)) {
      if (!current) {
        current = { id: "overview", media: [] };
        chapters.push(current);
      }
      current.media.push(block);
    }
  }
  return { chapters, tldr };
}

export function caseChapters(project: PayloadProject): Chapter[] {
  return parseChapters(project).chapters;
}

export function caseTldr(project: PayloadProject): Chapter | null {
  return parseChapters(project).tldr;
}

export function caseShow(project: PayloadProject): ShowItem[] {
  if (!SHOW_VIEW) return [];
  const items: ShowItem[] = [];
  const push = (media: Parameters<typeof mediaImageUrl>[0], wide: boolean, title?: string | null, caption?: string | null) => {
    const url = mediaImageUrl(media);
    if (!url) return;
    items.push({ id: `design-${items.length + 1}`, url, title, caption, wide, aspect: mediaAspect(media, 16 / 10) });
  };
  for (const block of project.content ?? []) {
    if (block.blockType === "image" && inShow(block)) push(block.image, true, null, block.caption);
    if (block.blockType === "imageGrid" && inShow(block)) {
      for (const item of block.items ?? []) push(item.image, block.columns === "1", item.title, item.caption);
    }
  }
  if (!items.length && process.env.NODE_ENV === "development") return placeholderDesigns();
  return items;
}

// ---------------------------------------------------------------------------
// DEVELOPMENT ONLY: placeholder designs so the Show view can be tried before
// real images are added. Never used in a production build (NODE_ENV check
// above). Delete this block and the line above to turn them off.
// ---------------------------------------------------------------------------
function wireframe(n: number, w: number, h: number, tint: string) {
  const sidebar = n % 2 === 0;
  const cards = Array.from({ length: 3 }, (_, i) => {
    const x = (sidebar ? 0.27 : 0.08) * w + i * ((sidebar ? 0.65 : 0.84) * w) / 3;
    const cw = ((sidebar ? 0.65 : 0.84) * w) / 3 - 0.02 * w;
    return `<rect x="${x}" y="${0.42 * h}" width="${cw}" height="${0.3 * h}" rx="${0.012 * w}" fill="#fff" stroke="#e4e4e7"/>
      <rect x="${x + 0.02 * w}" y="${0.46 * h}" width="${cw * 0.55}" height="${0.025 * h}" rx="4" fill="#d4d4d8"/>
      <rect x="${x + 0.02 * w}" y="${0.52 * h}" width="${cw * 0.35}" height="${0.06 * h}" rx="4" fill="${tint}" opacity=".85"/>`;
  }).join("");
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}">
    <rect width="${w}" height="${h}" fill="#f4f4f5"/>
    <rect width="${w}" height="${0.08 * h}" fill="#fff"/>
    <circle cx="${0.03 * w}" cy="${0.04 * h}" r="${0.008 * w}" fill="${tint}"/>
    <rect x="${0.05 * w}" y="${0.03 * h}" width="${0.12 * w}" height="${0.02 * h}" rx="4" fill="#d4d4d8"/>
    ${sidebar ? `<rect y="${0.08 * h}" width="${0.22 * w}" height="${0.92 * h}" fill="#fff"/>${[0, 1, 2, 3, 4].map((i) => `<rect x="${0.03 * w}" y="${(0.14 + i * 0.07) * h}" width="${0.14 * w}" height="${0.022 * h}" rx="4" fill="${i === 1 ? tint : "#e4e4e7"}"/>`).join("")}` : ""}
    <rect x="${(sidebar ? 0.27 : 0.08) * w}" y="${0.15 * h}" width="${0.34 * w}" height="${0.05 * h}" rx="6" fill="#18181b"/>
    <rect x="${(sidebar ? 0.27 : 0.08) * w}" y="${0.24 * h}" width="${0.46 * w}" height="${0.025 * h}" rx="4" fill="#a1a1aa"/>
    <rect x="${(sidebar ? 0.27 : 0.08) * w}" y="${0.29 * h}" width="${0.38 * w}" height="${0.025 * h}" rx="4" fill="#d4d4d8"/>
    ${cards}
    <text x="${w / 2}" y="${0.9 * h}" text-anchor="middle" font-family="ui-monospace, monospace" font-size="${0.022 * w}" fill="#a1a1aa" letter-spacing="2">PLACEHOLDER DESIGN ${n}</text>
  </svg>`;
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}

function placeholderDesigns(): ShowItem[] {
  const tints = ["#6d3fe6", "#0a7f57", "#e0457b", "#f2a93b", "#3f7be6"];
  const specs = [
    { wide: true, w: 1600, h: 1000, title: "Placeholder · Hero screen", caption: "A full-width design (Full-width Image block)." },
    { wide: false, w: 1200, h: 900, title: "Placeholder · Onboarding", caption: "Half-width (Image Grid, 2 columns)." },
    { wide: false, w: 1200, h: 1500, title: "Placeholder · Mobile flow" },
    { wide: false, w: 1200, h: 800, title: "Placeholder · Settings" },
    { wide: false, w: 1200, h: 1000, title: "Placeholder · Empty state" },
  ];
  return specs.map((sp, i) => ({
    id: `design-${i + 1}`,
    url: wireframe(i + 1, sp.w, sp.h, tints[i % tints.length]),
    title: sp.title,
    caption: sp.caption ?? null,
    wide: sp.wide,
    aspect: sp.w / sp.h,
  }));
}

export function showTocItems(items: ShowItem[]) {
  return items.map((it, i) => ({ id: it.id, label: it.title || it.caption || `Design ${i + 1}` }));
}

export function tocItems(chapters: Chapter[]) {
  return chapters
    .filter((c) => c.kicker || c.title)
    .map((c) => ({ id: c.id, label: (c.kicker || c.title) as string }));
}

// "*Asterisks*" in the TL;DR mark the phrase to colour.
export function splitHighlight(text: string): { text: string; highlight: boolean }[] {
  return text
    .split(/(\*[^*]+\*)/g)
    .filter(Boolean)
    .map((part) =>
      part.startsWith("*") && part.endsWith("*")
        ? { text: part.slice(1, -1), highlight: true }
        : { text: part, highlight: false },
    );
}
