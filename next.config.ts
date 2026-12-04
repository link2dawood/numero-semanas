import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Path normalisation lives in src/middleware.ts: consolidated pages (301, see
  // src/lib/redirects.ts) and trailing slashes (308), combined into one hop.
  skipTrailingSlashRedirect: true,
  // Include pdfkit standard fonts for @react-pdf/renderer in serverless bundles
  outputFileTracingIncludes: {
    "/api/pdf/semanas/\\[year\\]": ["node_modules/pdfkit/js/standard-fonts/**/*"],
    "/api/pdf/semanas-2027": ["node_modules/pdfkit/js/standard-fonts/**/*"],
  },
  // Ensure @react-pdf dependencies are properly traced
  serverExternalPackages: ["@react-pdf/renderer"],
  // Next 15 streams metadata of dynamic pages (the home page) into <body> for
  // user agents outside its "HTML-limited bots" list, Googlebot included.
  // Matching every agent keeps <title>, description and canonical in <head>
  // for all crawlers; generateMetadata is synchronous here, so nothing waits.
  htmlLimitedBots: /.*/,
  images: {
    // AVIF first for browsers that accept it, WebP otherwise. Raster images are
    // statically imported (content-hashed URLs), so optimised variants inherit
    // the immutable one-year cache of /_next/static.
    formats: ["image/avif", "image/webp"],
  },
  turbopack: {
    root: process.cwd(),
  },
};

export default nextConfig;
