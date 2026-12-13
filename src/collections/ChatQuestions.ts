import type { CollectionConfig } from "payload";

// Anonymous log of questions visitors ask the site chat: just the question,
// the page and the time. No IP, name or email is ever stored. Questions that
// contain an email address are not logged at all (see src/app/api/chat).
export const ChatQuestions: CollectionConfig = {
  slug: "chat-questions",
  labels: { singular: "Chat question", plural: "Chat questions" },
  access: {
    // Written only by the server (local API, which skips access checks).
    read: ({ req }) => Boolean(req.user),
    create: () => false,
    update: () => false,
    delete: ({ req }) => Boolean(req.user),
  },
  admin: {
    useAsTitle: "question",
    defaultColumns: ["question", "page", "createdAt"],
    description: "What visitors ask the chat. Anonymous: no IP, name or email.",
  },
  timestamps: true,
  fields: [
    { name: "question", type: "textarea", required: true, admin: { readOnly: true } },
    { name: "page", type: "text", admin: { readOnly: true } },
  ],
};
