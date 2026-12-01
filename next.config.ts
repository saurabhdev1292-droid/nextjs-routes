import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* Intercepting routes (@modal) intentionally let one slot have URLs the
     other doesn't, which strict Turbopack route matching rejects. This flag
     (as suggested by the build error) re-enables the classic matching. */
  deprecated: {
    looseRouteMatching: true,
  },
  experimental: {
    agentFeedback: true,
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
