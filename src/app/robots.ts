import type { MetadataRoute } from "next";

import { SITE_URL } from "@/lib/seo";

// /robots.txt: everything is crawlable except the CMS, its API and analytics.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/", disallow: ["/admin", "/api/", "/ingest/"] },
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
