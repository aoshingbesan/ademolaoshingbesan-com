import type { CollectionConfig } from "payload";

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
      name: "caseStudy",
      type: "richText",
      admin: { description: "Full case study body — migrated from the Framer site." },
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
