import { createClient } from "next-sanity";

import { apiVersion, dataset, projectId } from "@/sanity/env";

export const client = createClient({
  projectId,
  dataset,
  apiVersion,
  // Cached, unauthenticated reads — fine for public content like ours.
  // Switch to false + a token if we ever need to preview unpublished drafts.
  useCdn: true,
});
