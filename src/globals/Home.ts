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
      name: "role",
      type: "text",
      label: "Hero role label",
      admin: { description: 'Short title next to your name, e.g. "Product Designer & Engineer".' },
    },
    {
      name: "availability",
      type: "text",
      label: "Hero availability badge",
      admin: {
        description:
          'Text in the status pill, e.g. "Open to work". Leave blank to hide the badge.',
      },
    },
    {
      name: "introBold",
      type: "textarea",
      label: "Hero intro (bold line)",
      admin: {
        description: "The short, bold value-prop line right under your name/role.",
      },
    },
    {
      name: "bioPara1",
      type: "textarea",
      label: "Hero bio paragraph",
    },
    {
      name: "shippedWork",
      type: "array",
      label: "Hero — shipped work icons",
      admin: {
        description:
          "Small clickable icons inline with the hero's opening line — things you've shipped. Each is a link; upload a square icon or it falls back to initials.",
      },
      fields: [
        {
          name: "label",
          type: "text",
          required: true,
          admin: { description: 'Name shown on hover, e.g. "Lindy".' },
        },
        {
          name: "url",
          type: "text",
          admin: { description: "Where the icon links to — live site or case study." },
        },
        {
          name: "icon",
          type: "upload",
          relationTo: "media",
        },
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
      name: "alsoBuilding",
      type: "array",
      label: "Also building",
      admin: {
        description:
          "Other things you're building outside client/case-study work — a small list near the bottom of Home. Each row links out.",
      },
      fields: [
        { name: "title", type: "text", required: true },
        { name: "description", type: "text", required: true },
        { name: "url", type: "text", admin: { description: "Where the row links to." } },
      ],
    },
    {
      name: "testimonials",
      type: "array",
      admin: {
        description:
          "Not currently shown anywhere on the site (the Testimonials section was removed from Home) — kept here so the quotes aren't lost if it comes back.",
      },
      fields: [
        { name: "quote", type: "textarea", required: true },
        { name: "name", type: "text", required: true },
        { name: "role", type: "text" },
      ],
    },
  ],
};
