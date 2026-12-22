import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";

/**
 * Robots.txt configuration
 *
 * Historical pages (before 2025) are blocked to:
 * 1. Save crawl budget for current/future content
 * 2. Prevent "Excluded by noindex" warnings in Search Console
 * 3. Align with sitemap.xml which starts at 2025
 */
export default function robots(): MetadataRoute.Robots {
  // Years before this are noindexed in page metadata and excluded from sitemap
  const NOINDEX_BEFORE_YEAR = 2025;

  // Generate disallow patterns for historical years
  const historicalYearPatterns: string[] = [];
  for (let year = 2020; year < NOINDEX_BEFORE_YEAR; year++) {
    // Block week pages: /semana/*/2020, /semana/*/2021, etc.
    historicalYearPatterns.push(`/semana/*/${year}`);
    // Block yearly overview pages: /semanas/2020, /calendario/2020, etc.
    historicalYearPatterns.push(`/semanas/${year}`);
    historicalYearPatterns.push(`/calendario/${year}`);
    // Block holiday pages: /festivos/2020, /festivos/2020/*, /festivos/*/2020
    historicalYearPatterns.push(`/festivos/${year}`);
    historicalYearPatterns.push(`/festivos/${year}/*`);
    historicalYearPatterns.push(`/festivos/*/${year}`);
  }

  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: [
        // API endpoints (PDF, ICS, OG images, contact form)
        "/api/",
        // Widget embed page (meant for iframes, not direct indexing)
        "/widget",
        // Historical years (noindexed, not in sitemap - save crawl budget)
        ...historicalYearPatterns,
      ],
    },
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
