import type { CollectionConfig } from "payload";

export const Experiments: CollectionConfig = {
  slug: "experiments",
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
      required: true,
    },
    {
      name: "description",
      type: "textarea",
    },
    {
      name: "color",
      type: "text",
      label: "Tile color",
      admin: { description: "Hex color for the icon tile, e.g. #2f6fed" },
    },
    {
      name: "order",
      type: "number",
      admin: { description: "Lower numbers show first." },
    },
  ],
};
