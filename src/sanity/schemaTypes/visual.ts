import { defineField, defineType } from "sanity";

export const visual = defineType({
  name: "visual",
  title: "Visual",
  type: "document",
  fields: [
    defineField({
      name: "title",
      title: "Title / caption",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "image",
      title: "Image",
      type: "image",
      options: { hotspot: true },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "order",
      title: "Sort order",
      type: "number",
      description: "Lower numbers show first.",
    }),
  ],
  preview: {
    select: { title: "title", media: "image" },
  },
});
