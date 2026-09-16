import type { CollectionConfig } from "payload";

export const Visuals: CollectionConfig = {
  slug: "visuals",
  access: {
    read: () => true,
  },
  admin: {
    useAsTitle: "title",
  },
  fields: [
    {
      name: "title",
      type: "text",
      label: "Title / caption",
      required: true,
    },
    {
      name: "image",
      type: "upload",
      relationTo: "media",
      required: true,
    },
    {
      name: "order",
      type: "number",
      admin: { description: "Lower numbers show first." },
    },
  ],
};
