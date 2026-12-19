import type { NextConfig } from "next";
import createMDX from "@next/mdx";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  // Our root layout lives under [lang], so unmatched addresses need their own 404 page (src/app/global-not-found.tsx).
  experimental: { globalNotFound: true },
  // Lets .mdx files act as pages (project case studies, research write-ups).
  pageExtensions: ["ts", "tsx", "md", "mdx"],
  images: {
    qualities: [75, 90],
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

const withMDX = createMDX({});

export default withMDX(nextConfig);
