import type { NextConfig } from "next";
import createMDX from "@next/mdx";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  // Lets .mdx files act as pages (project case studies, research write-ups).
  pageExtensions: ["ts", "tsx", "md", "mdx"],
  poweredByHeader: false,
  // The site used to have /en, /si and /ta pages. Shared links and printed CVs with those addresses open the same page.
  async redirects() {
    return [
      // Two rules: one rule with an optional path would send "/en" to an empty address.
      { source: "/:lang(en|si|ta)", destination: "/", permanent: true },
      { source: "/:lang(en|si|ta)/:path+", destination: "/:path+", permanent: true },
    ];
  },
  // Safe response headers that keep every page static. A nonce-based CSP would force dynamic rendering, so it is left out.
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=(), usb=()" },
          { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
        ],
      },
    ];
  },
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
