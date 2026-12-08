import type { NextConfig } from "next";
import { withPayload } from "@payloadcms/next/withPayload";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      // Media uploaded via the Payload admin, served from Vercel Blob.
      { protocol: "https", hostname: "*.public.blob.vercel-storage.com" },
    ],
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
