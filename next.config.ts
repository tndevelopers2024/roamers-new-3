import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  images: {
    unoptimized: true,
  },
  // Only the Andaman page is public for now: the home page redirects to it.
  // Remove this to bring the home page back (app/page.tsx is untouched).
  async redirects() {
    return [{ source: "/", destination: "/andaman-group-trip", permanent: false }];
  },
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
