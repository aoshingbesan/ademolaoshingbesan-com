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
    defaultColumns: ["title", "category", "year", "featured"],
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
      name: "category",
      type: "text",
      admin: { description: "Used for the filter tabs on the Projects page." },
    },
    {
      name: "description",
      type: "textarea",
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
          "The narrative body — add as many sections as this project needs, in any order.",
      },
      blocks: caseStudyBlocks,
    },
    {
      name: "featured",
      type: "checkbox",
      label: "Featured on Home",
      defaultValue: false,
    },
    {
      name: "order",
      type: "number",
      admin: { description: "Lower numbers show first." },
    },
  ],
};
