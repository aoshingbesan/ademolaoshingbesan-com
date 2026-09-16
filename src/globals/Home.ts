import type { GlobalConfig } from "payload";

// Singleton content for the Home page. Page layout stays in code — this is
// just the text/media that changes: hero copy, the marquee, testimonials.
export const Home: GlobalConfig = {
  slug: "home",
  access: {
    read: () => true,
  },
  fields: [
    {
      name: "tagline",
      type: "text",
      label: "Hero tagline",
    },
    {
      name: "bioPara1",
      type: "textarea",
      label: "Hero bio paragraph",
    },
    {
      name: "companies",
      type: "array",
      label: "Clients (hero line)",
      fields: [
        { name: "name", type: "text", required: true },
        { name: "url", type: "text" },
      ],
    },
    {
      name: "marqueeImages",
      type: "array",
      label: "Marquee images",
      admin: {
        description:
          "Real project covers for the infinite-scroll strip. Leave empty to keep showing placeholder tiles.",
      },
      fields: [{ name: "image", type: "upload", relationTo: "media", required: true }],
    },
    {
      name: "marqueePlaceholderCount",
      type: "number",
      label: "Placeholder tile count",
      defaultValue: 4,
      admin: {
        description: "Only used while marqueeImages is empty.",
      },
    },
    {
      name: "testimonials",
      type: "array",
      fields: [
        { name: "quote", type: "textarea", required: true },
        { name: "name", type: "text", required: true },
        { name: "role", type: "text" },
      ],
    },
  ],
};
