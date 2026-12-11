import type { GlobalConfig } from "payload";

// Singleton content for the About page.
export const About: GlobalConfig = {
  slug: "about",
  access: {
    read: () => true,
  },
  fields: [
    {
      name: "heroBio",
      type: "textarea",
      label: "Hero bio paragraph",
    },
    {
      name: "currently",
      type: "text",
      label: '"Currently:" line',
    },
    {
      name: "stats",
      type: "array",
      fields: [
        { name: "value", type: "text", required: true },
        { name: "label", type: "text", required: true },
      ],
    },
    {
      name: "photos",
      type: "array",
      label: "Photo strip images",
      admin: {
        description:
          "Real photos for the infinite-scroll strip. Leave empty to keep showing placeholder tiles.",
      },
      fields: [{ name: "image", type: "upload", relationTo: "media", required: true }],
    },
    {
      name: "photoPlaceholderCount",
      type: "number",
      label: "Placeholder tile count",
      defaultValue: 6,
      admin: {
        description: "Only used while photos is empty.",
      },
    },
    {
      name: "storyParagraphs",
      type: "array",
      label: "The story — career paragraphs",
      fields: [{ name: "paragraph", type: "textarea", required: true }],
    },
    {
      name: "closingParagraph",
      type: "textarea",
      label: "The story — closing personal paragraph",
    },
    {
      name: "experience",
      type: "array",
      fields: [
        { name: "role", type: "text", required: true },
        { name: "company", type: "text", required: true },
        {
          name: "period",
          type: "text",
          admin: { description: 'e.g. "2024 – Present". Rows ending in "Present" also show under the bio on Home.' },
        },
        {
          name: "lane",
          type: "select",
          options: [
            { label: "Design", value: "design" },
            { label: "Engineering", value: "engineering" },
            { label: "Both", value: "both" },
          ],
          admin: { description: "Colours the dot next to this row." },
        },
      ],
    },
    {
      name: "education",
      type: "array",
      fields: [
        { name: "degree", type: "text", required: true },
        { name: "institution", type: "text", required: true },
        { name: "period", type: "text" },
        {
          name: "grade",
          type: "text",
          admin: { description: 'e.g. "4.75/5.0 (Top Graduating Student)"' },
        },
      ],
    },
    {
      name: "howIWork",
      type: "array",
      label: "How I Work",
      fields: [
        { name: "title", type: "text", required: true },
        { name: "description", type: "textarea" },
      ],
    },
    {
      name: "skills",
      type: "array",
      fields: [
        { name: "skill", type: "text", required: true },
        {
          name: "lane",
          type: "select",
          options: [
            { label: "Design", value: "design" },
            { label: "Engineering", value: "engineering" },
            { label: "Both", value: "both" },
          ],
          admin: { description: "Colours the dot next to this row." },
        },
      ],
    },
    {
      name: "certifications",
      type: "array",
      label: "Bootcamps and Certifications",
      fields: [
        { name: "title", type: "text", required: true },
        { name: "issuer", type: "text" },
        { name: "date", type: "text" },
      ],
    },
  ],
};
