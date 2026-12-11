import type { Field, GlobalConfig } from "payload";

// The web résumé at /resume. Separate from About so it can hold the full,
// detailed version (highlights per role, leadership, community, awards)
// while About stays short. Every list here can grow: add a row, save, and
// the page updates within a minute.

const laneField: Field = {
  name: "lane",
  type: "select",
  options: [
    { label: "Design", value: "design" },
    { label: "Engineering", value: "engineering" },
    { label: "Both", value: "both" },
  ],
  admin: { description: "Colours the dot. Leave empty to guess from the role." },
};

// One role somewhere: a job, a leadership post, a volunteer role.
const entryFields: Field[] = [
  {
    type: "row",
    fields: [
      { name: "role", type: "text", required: true, admin: { width: "50%" } },
      { name: "organisation", type: "text", required: true, admin: { width: "50%" } },
    ],
  },
  {
    type: "row",
    fields: [
      { name: "location", type: "text", admin: { width: "50%", description: "e.g. Kigali, Rwanda" } },
      { name: "period", type: "text", admin: { width: "50%", description: "e.g. July 2024 – Present" } },
    ],
  },
  {
    name: "blurb",
    type: "textarea",
    admin: { description: "Optional one line about the organisation, shown in grey under the role." },
  },
  laneField,
  {
    name: "highlights",
    type: "array",
    labels: { singular: "Highlight", plural: "Highlights" },
    admin: { description: "What you did and the result. One point per row." },
    fields: [{ name: "text", type: "textarea", required: true }],
  },
];

export const Resume: GlobalConfig = {
  slug: "resume",
  label: "Résumé",
  admin: {
    description: "The detailed résumé at /resume. Skills and tools come from About.",
  },
  fields: [
    {
      type: "tabs",
      tabs: [
        {
          label: "Intro",
          fields: [
            { name: "title", type: "text", defaultValue: "Product Designer & Design Engineer" },
            { name: "summary", type: "textarea", admin: { description: "A short paragraph under your name. Optional." } },
          ],
        },
        {
          label: "Education",
          fields: [
            {
              name: "education",
              type: "array",
              fields: [
                {
                  type: "row",
                  fields: [
                    { name: "institution", type: "text", required: true, admin: { width: "50%" } },
                    { name: "degree", type: "text", required: true, admin: { width: "50%" } },
                  ],
                },
                { name: "period", type: "text", admin: { description: "e.g. January 2023 – July 2026" } },
                { name: "honours", type: "text", admin: { description: "e.g. First Class Honors (4.75/5.0) | Top Graduating Student" } },
                {
                  name: "courseGroups",
                  label: "Coursework",
                  type: "array",
                  fields: [
                    { name: "title", type: "text", required: true, admin: { description: "e.g. Software Engineering and Computer Science" } },
                    { name: "text", type: "textarea", required: true },
                  ],
                },
              ],
            },
          ],
        },
        {
          label: "Experience",
          fields: [
            {
              name: "experience",
              label: "Work experience",
              type: "array",
              admin: { description: "Most recent first." },
              fields: entryFields,
            },
          ],
        },
        {
          label: "Projects",
          fields: [
            {
              name: "projects",
              label: "Selected projects",
              type: "array",
              fields: [
                {
                  type: "row",
                  fields: [
                    { name: "title", type: "text", required: true, admin: { width: "50%", description: "e.g. MedGuard" } },
                    { name: "subtitle", type: "text", admin: { width: "50%", description: "e.g. Civic Technology for Healthcare" } },
                  ],
                },
                { name: "description", type: "textarea" },
                {
                  type: "row",
                  fields: [
                    {
                      name: "linkLabel",
                      type: "text",
                      defaultValue: "Case study",
                      admin: { width: "50%", description: "e.g. Case study, Project, Live site" },
                    },
                    {
                      name: "link",
                      type: "text",
                      admin: { width: "50%", description: "A full URL, or a page on this site like /projects/medguard" },
                    },
                  ],
                },
                laneField,
              ],
            },
          ],
        },
        {
          label: "Leadership & community",
          fields: [
            {
              name: "leadership",
              label: "Leadership and university engagement",
              type: "array",
              fields: entryFields,
            },
            {
              name: "additionalLeadership",
              label: "Additional leadership and service",
              type: "textarea",
              admin: { description: "One line, comma separated." },
            },
            {
              name: "community",
              label: "Community engagement and social impact",
              type: "array",
              fields: entryFields,
            },
          ],
        },
        {
          label: "Awards & certifications",
          fields: [
            {
              name: "awards",
              label: "Awards, scholarships and recognition",
              type: "array",
              fields: [{ name: "text", type: "text", required: true }],
            },
            {
              name: "certifications",
              type: "array",
              fields: [
                {
                  type: "row",
                  fields: [
                    { name: "title", type: "text", required: true, admin: { width: "50%" } },
                    { name: "issuer", type: "text", admin: { width: "25%" } },
                    { name: "date", type: "text", admin: { width: "25%" } },
                  ],
                },
              ],
            },
          ],
        },
      ],
    },
  ],
};
