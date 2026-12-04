import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: [
        // API endpoints (PDF, ICS, OG images, contact form)
        "/api/",
        // Widget embed page (meant for iframes, not direct indexing)
        "/widget",
      ],
    },
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
