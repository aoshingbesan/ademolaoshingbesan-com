import { EXPERIMENTS } from "@/lib/experiments";
import { site } from "@/lib/site-data";
import { SITE_URL } from "@/lib/seo";
import {
  getAbout,
  getHome,
  getProjects,
  getResume,
  hasCaseStudy,
  projectLane,
  type PayloadProject,
} from "@/lib/payload-queries";

// Builds the chat's knowledge: one plain-text bundle of everything on the
// site, read from Payload. It goes in the system prompt and is prompt-cached,
// so it must be byte-for-byte stable between requests (no timestamps, stable
// order). Kept in memory for a few minutes so edits in Payload show up soon.

const TTL_MS = 5 * 60 * 1000;
let cached: { text: string; at: number } | null = null;

export async function siteKnowledge(): Promise<string> {
  if (cached && Date.now() - cached.at < TTL_MS) return cached.text;
  const text = await buildKnowledge();
  cached = { text, at: Date.now() };
  return text;
}

// Keys that are layout, media or bookkeeping, never content.
const SKIP_KEYS = new Set([
  "id",
  "blockName",
  "createdAt",
  "updatedAt",
  "order",
  "brandColor",
  "coverAspect",
  "coverVideo",
  "coverImage",
  "image",
  "images",
  "icon",
  "photos",
  "photoPlaceholderCount",
  "placement",
  "columns",
  "layout",
  "color",
  "lane",
  "globalType",
  "_status",
]);

type Json = string | number | boolean | null | undefined | Json[] | { [k: string]: Json };

// Lexical rich text → plain text, one line per paragraph / heading / list item.
function lexicalText(node: Json): string {
  if (!node || typeof node !== "object" || Array.isArray(node)) return "";
  const n = node as Record<string, Json>;
  if (typeof n.text === "string") return n.text;
  const children = Array.isArray(n.children) ? n.children.map(lexicalText).join("") : "";
  const block = ["paragraph", "heading", "listitem", "quote"].includes(String(n.type));
  return block ? `${n.type === "listitem" ? "- " : ""}${children}\n` : children;
}

// Content → indented "key: value" lines, dropping empty and non-content keys.
function toLines(input: unknown, indent = ""): string[] {
  const value = input as Json;
  if (value == null || value === "" || typeof value === "boolean") return [];
  if (typeof value === "string" || typeof value === "number") return [`${indent}${value}`];
  if (Array.isArray(value)) return value.flatMap((v) => toLines(v, indent));
  if ("root" in value && value.root && typeof value.root === "object") {
    return lexicalText(value.root)
      .split("\n")
      .map((l) => l.trim())
      .filter(Boolean)
      .map((l) => `${indent}${l}`);
  }
  const out: string[] = [];
  for (const [key, v] of Object.entries(value)) {
    if (SKIP_KEYS.has(key) || v == null || v === "") continue;
    if (typeof v === "string" || typeof v === "number") out.push(`${indent}${key}: ${v}`);
    else {
      const inner = toLines(v, `${indent}  `);
      if (inner.length) out.push(`${indent}${key}:`, ...inner);
    }
  }
  return out;
}

function projectText(p: PayloadProject): string {
  const { content, ...rest } = p;
  const url = p.slug && hasCaseStudy(p) ? `${SITE_URL}/projects/${p.slug}` : null;
  const head = [
    `### ${p.title}`,
    `lane: ${projectLane(p) === "engineering" ? "Engineering" : "Design"}`,
    url ? `case study page: ${url}` : "no written case study",
    p.wip ? "status: work in progress" : null,
  ].filter(Boolean);
  const body = toLines(rest);
  const story = content?.length ? ["case study content:", ...toLines(content, "  ")] : [];
  return [...head, ...body, ...story].join("\n");
}

async function buildKnowledge(): Promise<string> {
  const [home, about, resume, projects] = await Promise.all([getHome(), getAbout(), getResume(), getProjects()]);

  // Selected works are full project docs; the projects section covers them.
  const { selectedWorks, testimonials, ...homeRest } = home;
  const selected = (selectedWorks ?? []).map((p) => p.title).join(", ");

  const sections = [
    `# ${site.name}: site content`,
    [
      "## Contact and links",
      `website: ${SITE_URL}`,
      `email: ${site.email}`,
      `LinkedIn: ${site.links.linkedin}`,
      `GitHub: https://github.com/${site.githubUsername}`,
      `Dribbble: ${site.links.dribbble}`,
      `Behance: ${site.links.behance}`,
      `Pages: Home ${SITE_URL}/, About ${SITE_URL}/about, Résumé ${SITE_URL}/resume, Playground ${SITE_URL}/playground`,
    ].join("\n"),
    ["## Home page", ...toLines(homeRest), selected ? `selected works: ${selected}` : ""].join("\n"),
    ["## About page", ...toLines(about)].join("\n"),
    testimonials?.length ? ["## What people say", ...toLines(testimonials)].join("\n") : "",
    resume ? ["## Résumé", ...toLines(resume)].join("\n") : "",
    ["## Projects (in site order)", ...projects.map(projectText)].join("\n\n"),
    [
      "## Playground experiments (live interactive components visitors can play with)",
      ...EXPERIMENTS.map((e) => `- ${e.title}: ${e.blurb}`),
    ].join("\n"),
  ];
  return sections.filter(Boolean).join("\n\n");
}

// A short note on where the visitor is, sent with each question (not cached).
export async function pageNote(pathname: string): Promise<string> {
  const path = pathname.split("?")[0] || "/";
  if (path.startsWith("/projects/")) {
    const slug = decodeURIComponent(path.slice("/projects/".length).replace(/\/$/, ""));
    const projects = await getProjects();
    const p = projects.find((x) => x.slug === slug);
    return p
      ? `The visitor is reading the case study "${p.title}" (${path}). Questions like "this project" mean this one.`
      : `The visitor is on ${path}.`;
  }
  if (path.startsWith("/about")) return "The visitor is on the About page.";
  if (path.startsWith("/resume")) return "The visitor is on the Résumé page.";
  if (path.startsWith("/playground")) return "The visitor is on the Playground page (live interface experiments).";
  return "The visitor is on the Home page.";
}
