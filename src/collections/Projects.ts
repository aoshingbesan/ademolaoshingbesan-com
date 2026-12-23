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
    defaultColumns: ["title", "lane", "year", "order"],
  },
  // Tabs only group the form in the admin; they don't change the data.
  // Sidebar: slug, lane, work in progress, order.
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
          "Which side of the work this sits on. Drives the Design / Engineering filter, the lane colour, the card chip and which character appears on the case study. Left blank, it is guessed from the title.",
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
      name: "order",
      type: "number",
      admin: { position: "sidebar", description: "Lower numbers show first." },
    },
    {
      type: "tabs",
      tabs: [
        {
          label: "Card",
          description:
            "Everything the project card needs. A project without a case study only needs this tab: add the Live site URL and the card links straight to the website.",
          fields: [
            {
              name: "description",
              type: "textarea",
              admin: {
                description:
                  "One line on the card and in the case study's side card. Also used for search results when the TL;DR text is empty.",
              },
            },
            {
              name: "coverImage",
              type: "upload",
              relationTo: "media",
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
                description: "Shape of the card. Mixing shapes makes the two grid columns stagger naturally.",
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
              name: "liveUrl",
              type: "text",
              label: "Live site URL",
              admin: {
                description:
                  "With a case study: a “View live site” button on the case study. Without one: the card links straight here.",
              },
            },
          ],
        },
        {
          label: "Case study",
          description: "The facts and summary at the top of the case study page.",
          fields: [
            {
              name: "year",
              type: "text",
              admin: { description: 'Chip on the case study cover and the card, e.g. "2025"' },
            },
            {
              name: "projectType",
              type: "text",
              admin: { description: 'Chip on the case study cover, e.g. "Capstone project", "Side project"' },
            },
            {
              name: "role",
              type: "text",
              admin: {
                description: 'Your role, on the project card and in the case study facts, e.g. "Founding Product Designer".',
              },
            },
            {
              name: "timeline",
              type: "text",
              admin: { description: 'e.g. "May – Jun 2026"' },
            },
            {
              name: "client",
              type: "text",
              admin: { description: "Company or product name, under the title in the side card and on the link preview image." },
            },
            {
              name: "tools",
              type: "array",
              admin: { description: "One tool per row, shown in the case study facts." },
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
              name: "tldr",
              type: "textarea",
              label: "TL;DR text",
              admin: {
                description:
                  "One or two plain sentences, used for search results, link previews and the résumé. Also shown at the top of the case study, unless the content has a Text Section labelled “TL;DR”: that one shows instead, with bold, bullet points and links. Wrap the result in *asterisks* to colour it.",
              },
            },
          ],
        },
        {
          label: "Content",
          fields: [
            {
              name: "content",
              type: "blocks",
              label: "Case Study Content",
              admin: {
                description:
                  "The case study, in order. Each Text Section with a label is a numbered chapter. TELL (the story): Text Sections, Stat Rows and Options. SHOW (the designs): Full-width Images and Image Grids. A Tell | Show switch appears on the page once there is at least one image block.",
              },
              blocks: caseStudyBlocks,
            },
          ],
        },
      ],
    },
  ],
};
