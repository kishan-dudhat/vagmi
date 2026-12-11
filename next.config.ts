import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Phase 1 is a fully static site: every page is pre-rendered to HTML at build
  // time and deployed as plain files (Netlify serves the `out` folder).
  output: "export",
  // Consistent trailing-slash URLs match the canonical URLs and the sitemap.
  trailingSlash: true,
  reactStrictMode: true,
  // Images are optimised ahead of time by `npm run images` (AVIF + WebP at
  // several widths), so the runtime image optimiser is not needed.
  images: { unoptimized: true },
};

export default nextConfig;
