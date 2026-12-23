import type { CollectionConfig } from "payload";

// Backs every image field on the other collections. Files land in Vercel
// Blob (see the vercelBlobStorage plugin in payload.config.ts) — nothing is
// stored on disk.
export const Media: CollectionConfig = {
  slug: "media",
  access: {
    read: () => true,
  },
  fields: [
    {
      name: "alt",
      type: "text",
    },
  ],
  upload: true,
};
