import type { CollectionConfig } from "payload";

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
