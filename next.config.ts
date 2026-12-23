import type { NextConfig } from "next";
import { withPayload } from "@payloadcms/next/withPayload";

// PostHog is reached through /ingest on this domain (see src/instrumentation-client.ts).
const POSTHOG_HOST = process.env.NEXT_PUBLIC_POSTHOG_HOST?.trim() || "https://us.i.posthog.com";
const POSTHOG_ASSETS = POSTHOG_HOST.replace(".i.posthog.com", "-assets.i.posthog.com");

const nextConfig: NextConfig = {
  images: {
    // 75 for most images; 85 for the full-screen design viewer.
    qualities: [75, 85],
    remotePatterns: [
      // Media uploaded via the Payload admin, served from Vercel Blob.
      { protocol: "https", hostname: "*.public.blob.vercel-storage.com" },
    ],
  },
  // PostHog's API paths end in a slash; don't redirect them.
  skipTrailingSlashRedirect: true,
  async rewrites() {
    return [
      { source: "/ingest/static/:path*", destination: `${POSTHOG_ASSETS}/static/:path*` },
      { source: "/ingest/:path*", destination: `${POSTHOG_HOST}/:path*` },
    ];
  },
  // Old routes from before the two-panel redesign. Temporary (307) until the
  // new structure has settled, so they can still be changed.
  async redirects() {
    return [
      { source: "/projects", destination: "/", permanent: false },
      { source: "/experiments", destination: "/playground?type=experiments", permanent: false },
      { source: "/visuals", destination: "/playground?type=visuals", permanent: false },
    ];
  },
};

export default withPayload(nextConfig, { devBundleServerPackages: false });
