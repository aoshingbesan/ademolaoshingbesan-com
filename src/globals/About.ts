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
        { name: "period", type: "text" },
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
      fields: [{ name: "skill", type: "text", required: true }],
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
