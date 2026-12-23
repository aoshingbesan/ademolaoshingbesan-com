import { notFound } from "next/navigation";

// Any address that matches no other route lands here and shows the site's own
// 404 (../not-found.tsx) inside the normal layout. Real routes (/admin, /api,
// case studies, metadata files, /ingest) are more specific and always win.
export default function Missing() {
  notFound();
}
