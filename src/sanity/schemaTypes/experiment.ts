import { defineField, defineType } from "sanity";

export const experiment = defineType({
  name: "experiment",
  title: "Experiment",
  type: "document",
  fields: [
    defineField({
      name: "title",
      title: "Title",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "description",
      title: "Description",
      type: "text",
      rows: 3,
    }),
    defineField({
      name: "color",
      title: "Tile color",
      type: "string",
      description: "Hex color for the icon tile, e.g. #2f6fed",
    }),
    defineField({
      name: "order",
      title: "Sort order",
      type: "number",
      description: "Lower numbers show first.",
    }),
  ],
  preview: {
    select: { title: "title", subtitle: "description" },
  },
});
