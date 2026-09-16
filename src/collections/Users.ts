import type { CollectionConfig } from "payload";

// Admin login only — this is you, not site visitors.
export const Users: CollectionConfig = {
  slug: "users",
  auth: true,
  admin: {
    useAsTitle: "email",
  },
  fields: [],
};
