/**
 * Embedded Sanity Studio, mounted at /studio/[[...tool]] so the whole
 * Studio (structure, vision, etc.) is served from within this Next app
 * instead of a separate *.sanity.studio deployment.
 */
import { NextStudio } from "next-sanity/studio";

import config from "../../../../sanity.config";

export const dynamic = "force-static";

export { metadata, viewport } from "next-sanity/studio";

export default function StudioPage() {
  return <NextStudio config={config} />;
}
