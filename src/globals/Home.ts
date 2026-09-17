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
      name: "selectedWorks",
      type: "relationship",
      relationTo: "projects",
      hasMany: true,
      admin: {
        description:
          "Pick up to 4 projects to feature here, in order. Each links straight to its case study — the live-site link (if any) lives on that case study page, not here.",
      },
      validate: (value) => {
        if (Array.isArray(value) && value.length > 4) {
          return "Choose at most 4 projects for Selected Works.";
        }
        return true;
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
