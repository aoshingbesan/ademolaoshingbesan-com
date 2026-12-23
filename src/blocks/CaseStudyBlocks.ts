import type { Block } from "payload";
import { lexicalEditor } from "@payloadcms/richtext-lexical";

import { SHOW_VIEW } from "../lib/show-view";

// A narrative section — e.g. "PROBLEM / Hiring a contractor is a guessing
// game" followed by body copy. The bulk of a case study is a sequence of
// these.
export const TextSectionBlock: Block = {
  slug: "textSection",
  labels: { singular: "Text Section", plural: "Text Sections" },
  fields: [
    {
      name: "eyebrow",
      type: "text",
      label: "Eyebrow label",
      admin: {
        description:
          'Small uppercase label above the heading, e.g. "Problem". Each labelled section is a numbered chapter. Leave it empty to continue the chapter above, e.g. more text after an image.',
      },
    },
    {
      name: "heading",
      type: "text",
    },
    {
      name: "body",
      type: "richText",
      editor: lexicalEditor(),
    },
  ],
};

// A row of stat cards — e.g. "70% / worry about hiring an unreliable
// contractor", "41% / ...", "33% / ...".
export const StatRowBlock: Block = {
  slug: "statRow",
  labels: { singular: "Stat Row", plural: "Stat Rows" },
  fields: [
    {
      name: "eyebrow",
      type: "text",
      label: "Eyebrow label",
      admin: { description: 'e.g. "Most homeowners already expect this to go wrong"' },
    },
    {
      name: "stats",
      type: "array",
      fields: [
        { name: "value", type: "text", required: true, admin: { description: 'e.g. "70%"' } },
        { name: "label", type: "text", required: true },
      ],
    },
    {
      name: "citation",
      type: "text",
      admin: { description: "Small source line under the cards, optional." },
    },
  ],
};

// Where an image block appears: the Show gallery (default), inside the Tell
// story (in the chapter it follows), or both.
const placementField = {
  name: "placement",
  type: "select" as const,
  defaultValue: "show",
  options: [
    { label: "Show (designs gallery)", value: "show" },
    { label: "In the story (Tell)", value: "story" },
    { label: "Both", value: "both" },
  ],
  admin: {
    // Nothing to choose while the Show view is off (src/lib/show-view.ts).
    hidden: !SHOW_VIEW,
    description:
      "Show: only in the Show gallery. In the story: inside the Tell chapter this block follows. Both: in the chapter and the gallery.",
  },
};

// A grid of screenshots with captions — e.g. the numbered "1. Scope / 2.
// Match / 3. Compare / 4. Track" step-through, or a before/after comparison.
export const ImageGridBlock: Block = {
  slug: "imageGrid",
  labels: { singular: "Image Grid", plural: "Image Grids" },
  fields: [
    placementField,
    {
      name: "columns",
      type: "select",
      options: ["1", "2"],
      defaultValue: "2",
    },
    {
      name: "items",
      type: "array",
      fields: [
        { name: "image", type: "upload", relationTo: "media", required: true },
        { name: "title", type: "text", admin: { description: 'e.g. "1. Scope"' } },
        { name: "caption", type: "textarea" },
      ],
    },
  ],
};

// A single full-width image — e.g. the final polished screenshot in a
// browser-chrome frame.
export const ImageBlock: Block = {
  slug: "image",
  labels: { singular: "Full-width Image", plural: "Full-width Images" },
  fields: [
    placementField,
    { name: "image", type: "upload", relationTo: "media", required: true },
    { name: "caption", type: "text" },
  ],
};

// Options considered for a decision, shown as cards side by side, with the
// one you picked marked "Chosen". Sits inside the Text Section above it.
export const OptionsBlock: Block = {
  slug: "options",
  labels: { singular: "Options", plural: "Options" },
  fields: [
    {
      name: "title",
      type: "text",
      admin: { description: 'Small label above the cards, e.g. "Options I considered". Optional.' },
    },
    {
      name: "options",
      type: "array",
      minRows: 2,
      maxRows: 4,
      fields: [
        { name: "name", type: "text", required: true, admin: { description: 'e.g. "Chat-first"' } },
        { name: "description", type: "textarea" },
        { name: "chosen", type: "checkbox", label: "This is the one I chose" },
      ],
    },
  ],
};

export const caseStudyBlocks = [TextSectionBlock, StatRowBlock, ImageGridBlock, ImageBlock, OptionsBlock];
