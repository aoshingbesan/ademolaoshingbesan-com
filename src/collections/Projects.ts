import type { CollectionConfig } from "payload";

import { caseStudyBlocks } from "../blocks/CaseStudyBlocks";

// Auto-generate the slug from the title whenever the title changes and the
// slug hasn't been hand-edited — same convention as Sanity's `source: title`
// slug field, just implemented as a hook since Payload has no built-in one.
function slugify(value: string) {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export const Projects: CollectionConfig = {
  slug: "projects",
  access: {
    read: () => true,
  },
  admin: {
    useAsTitle: "title",
    defaultColumns: ["title", "category", "year", "order"],
  },
  fields: [
    {
      name: "title",
      type: "text",
      required: true,
    },
    {
      name: "slug",
      type: "text",
      unique: true,
      admin: {
        position: "sidebar",
        description: "Used in the case study URL (/projects/<slug>). Auto-filled from the title.",
      },
      hooks: {
        beforeValidate: [
          ({ value, data }) => {
            if (value) return slugify(value);
            if (data?.title) return slugify(data.title as string);
            return value;
          },
        ],
      },
    },
    {
      name: "year",
      type: "text",
      admin: { description: 'e.g. "2025"' },
    },
    {
      name: "lane",
      type: "select",
      label: "Lane",
      options: [
        { label: "Design", value: "design" },
        { label: "Engineering", value: "engineering" },
      ],
      admin: {
        position: "sidebar",
        description:
          "Which side of the work this sits on. Drives the Design / Engineering filter, the lane colour, the card chip and which character appears on the case study. Left blank, it is guessed from Category.",
      },
    },
    {
      name: "role",
      type: "text",
      admin: {
        description:
          'Your role, shown in the expanding chip on the project card and in the case study facts, e.g. "Founding Product Designer".',
      },
    },
    {
      name: "brandColor",
      type: "text",
      label: "Brand colour",
      admin: {
        description:
          "Hex colour of the mat the cover sits on (card, case study hero, Up next card), e.g. #F2C94C. Leave blank for a neutral mat.",
      },
    },
    {
      name: "coverVideo",
      type: "upload",
      relationTo: "media",
      admin: {
        description:
          "Optional short muted clip (6–15 s, MP4 or WebM) that autoplays on the card. The cover image is used as its poster.",
      },
    },
    {
      name: "coverAspect",
      type: "select",
      label: "Cover shape",
      defaultValue: "4/3",
      options: ["3/2", "4/3", "5/4", "1/1", "4/5", "16/10"],
      admin: {
        description:
          "Shape of the card. Mixing shapes makes the two grid columns stagger naturally.",
      },
    },
    {
      name: "wip",
      type: "checkbox",
      label: "Work in progress",
      defaultValue: false,
      admin: {
        position: "sidebar",
        description: "Shows the card, but locked, with a “Work in progress” tag instead of a link.",
      },
    },
    {
      name: "tldr",
      type: "textarea",
      label: "TL;DR",
      admin: {
        description:
          "One or two plain sentences, used for search results, link previews and the résumé. Also shown at the top of the case study, unless the content has a Text Section labelled “TL;DR”: that one shows instead, with bold, bullet points and links. Wrap the result in *asterisks* to colour it, e.g. “…which *cut onboarding time by 40%*.”",
      },
    },
    {
      name: "stats",
      type: "array",
      label: "Headline stats",
      admin: {
        description: "2–3 numbers under the TL;DR. Falls back to the single highlight stat below.",
      },
      fields: [
        { name: "value", type: "text", required: true, admin: { description: 'e.g. "+40%"' } },
        { name: "label", type: "text", required: true },
      ],
    },
    {
      name: "category",
      type: "text",
      admin: { description: 'Free label, e.g. "Product Design", "Frontend". Used to guess the lane when Lane is blank.' },
    },
    {
      name: "client",
      type: "text",
      admin: {
        description:
          'The company/product name shown first in the Selected Works meta line on Home, e.g. "Lindy", "UrbanQuest Inc."',
      },
    },
    {
      name: "stage",
      type: "text",
      admin: {
        description:
          'Project stage/scope shown in the Selected Works meta line and tags on Home, e.g. "0 to 1", "Design and build".',
      },
    },
    {
      name: "statValue",
      type: "text",
      label: "Highlight stat value",
      admin: {
        description:
          'Bold callout number in the Selected Works card on Home, e.g. "4+", "+200%". Leave blank to hide the stat line.',
      },
    },
    {
      name: "statLabel",
      type: "text",
      label: "Highlight stat label",
      admin: {
        description:
          'The sentence next to the stat value, e.g. "surfaces for Lindy\'s AI, built to drive usage and retention".',
      },
    },
    {
      name: "description",
      type: "textarea",
    },
    {
      name: "tags",
      type: "array",
      label: "Selected Works tags",
      admin: {
        description:
          "Up to 3 short tag pills shown on the Selected Works card on Home (separate from Tools, used on the case study page).",
      },
      fields: [{ name: "tag", type: "text", required: true }],
      validate: (value) => {
        if (Array.isArray(value) && value.length > 3) {
          return "Keep it to at most 3 tags.";
        }
        return true;
      },
    },
    {
      name: "coverImage",
      type: "upload",
      relationTo: "media",
    },
    {
      name: "liveUrl",
      type: "text",
      label: "Live site URL",
    },
    {
      name: "ctaLabel",
      type: "text",
      label: "Card CTA label",
      admin: {
        description:
          'Button text on the project card (Home and Work archive), e.g. "Read case study", "View live site", "View on Dribbble". Leave blank to auto-pick: "Read case study" if this project has case study content, else "View live site" if it has a live URL.',
      },
    },
    {
      name: "ctaUrl",
      type: "text",
      label: "Card CTA link",
      admin: {
        description:
          "Where the card's CTA goes. Leave blank to auto-pick the case study page or the live site URL. Only takes effect together with a CTA label above.",
      },
    },
    {
      name: "projectType",
      type: "text",
      admin: { description: 'e.g. "Professional", "Side project"' },
    },
    {
      name: "timeline",
      type: "text",
      admin: { description: 'e.g. "May – Jun 2026"' },
    },
    {
      name: "team",
      type: "array",
      admin: { description: 'One line per row, e.g. "Lead Product Designer (Me)"' },
      fields: [{ name: "line", type: "text", required: true }],
    },
    {
      name: "tools",
      type: "array",
      fields: [{ name: "line", type: "text", required: true }],
    },
    {
      name: "whatIDid",
      type: "array",
      label: "What I Did",
      admin: { description: "Bulleted list, one per row." },
      fields: [{ name: "line", type: "text", required: true }],
    },
    {
      name: "content",
      type: "blocks",
      label: "Case Study Content",
      admin: {
        description:
          "The case study, in any order. TELL (the story): Text Sections and Stat Rows. SHOW (the designs): Full-width Images and Image Grids. A Tell | Show switch appears on the page only when at least one image block is added.",
      },
      blocks: caseStudyBlocks,
    },
    {
      name: "order",
      type: "number",
      admin: { description: "Lower numbers show first." },
    },
  ],
};
