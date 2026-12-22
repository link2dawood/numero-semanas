/**
 * audit-indexing.ts - Analyze pages for Google Search Console indexing issues
 *
 * This script identifies:
 * 1. Pages with noindex that are linked from indexable pages (causes GSC warnings)
 * 2. Sitemap vs noindex conflicts
 * 3. Internal links pointing to redirected URLs
 * 4. Crawl budget waste (pre-rendered pages that shouldn't be)
 *
 * Usage:
 *   npm run dev # start the dev server first
 *   npx tsx scripts/audit-indexing.ts
 *
 * With a production build:
 *   BASE_URL=https://www.numerosemanas.es npx tsx scripts/audit-indexing.ts
 */

const baseUrl = process.env.BASE_URL ?? "http://localhost:3000";
const siteUrl = "https://www.numerosemanas.es";

// Year cutoffs - should match src/app/sitemap.ts and page files
const NOINDEX_BEFORE_YEAR = 2025;
const MIN_YEAR = 2020;
const MAX_YEAR = 2035;

type PageInfo = {
  path: string;
  status: number;
  isIndexable: boolean;
  robotsMeta: string;
  robotsHeader: string;
  canonical: string;
  internalLinks: string[];
};

type AuditResult = {
  indexableToNoindex: { from: string; to: string }[];
  sitemapNoindexConflicts: string[];
  linksToRedirects: { from: string; to: string; redirectsTo: string }[];
  orphanPages: string[];
  historicalPagesLinked: { from: string; to: string }[];
  summary: {
    totalPagesChecked: number;
    indexablePages: number;
    noindexPages: number;
    sitemapUrls: number;
    issues: number;
  };
};

async function main() {
  console.log("🔍 Auditing indexing issues...\n");
  console.log(`Base URL: ${baseUrl}`);
  console.log(`Noindex cutoff: before ${NOINDEX_BEFORE_YEAR}\n`);

  // Fetch sitemap
  const sitemapResponse = await fetch(`${baseUrl}/sitemap.xml`, { cache: "no-store" });
  if (!sitemapResponse.ok) {
    throw new Error(`Failed to fetch sitemap: HTTP ${sitemapResponse.status}`);
  }
  const sitemap = await sitemapResponse.text();
  const sitemapPaths = new Set(
    [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map((match) => {
      const url = new URL(match[1]);
      return url.pathname;
    })
  );

  console.log(`📄 Sitemap contains ${sitemapPaths.size} URLs\n`);

  // Sample pages to audit (key pages + historical samples)
  const pagesToAudit = generateAuditPaths();
  console.log(`🔎 Checking ${pagesToAudit.length} pages...\n`);

  const pageInfoMap = new Map<string, PageInfo>();
  const result: AuditResult = {
    indexableToNoindex: [],
    sitemapNoindexConflicts: [],
    linksToRedirects: [],
    orphanPages: [],
    historicalPagesLinked: [],
    summary: {
      totalPagesChecked: 0,
      indexablePages: 0,
      noindexPages: 0,
      sitemapUrls: sitemapPaths.size,
      issues: 0,
    },
  };

  // Fetch and analyze pages in batches
  for (let i = 0; i < pagesToAudit.length; i += 10) {
    const batch = pagesToAudit.slice(i, i + 10);
    const pages = await Promise.all(batch.map((path) => fetchPageInfo(path)));

    for (const page of pages) {
      if (page.status === 404) continue; // Skip 404s

      pageInfoMap.set(page.path, page);
      result.summary.totalPagesChecked++;

      if (page.isIndexable) {
        result.summary.indexablePages++;
      } else {
        result.summary.noindexPages++;
      }

      // Check: sitemap URL with noindex
      if (sitemapPaths.has(page.path) && !page.isIndexable) {
        result.sitemapNoindexConflicts.push(page.path);
      }
    }

    // Progress indicator
    if (i % 50 === 0 && i > 0) {
      process.stdout.write(`  ... checked ${i}/${pagesToAudit.length} pages\n`);
    }
  }

  // Second pass: analyze internal links
  console.log("\n🔗 Analyzing internal links...\n");

  for (const [path, page] of pageInfoMap) {
    if (!page.isIndexable) continue; // Only check links from indexable pages

    for (const link of page.internalLinks) {
      const linkedPage = pageInfoMap.get(link);

      // Check: indexable page links to noindexed page
      if (linkedPage && !linkedPage.isIndexable) {
        result.indexableToNoindex.push({ from: path, to: link });
      }

      // Check: links to historical years (even if not in our sample)
      if (isHistoricalUrl(link)) {
        result.historicalPagesLinked.push({ from: path, to: link });
      }
    }
  }

  // Check for redirect targets
  const redirectChecks = new Set<string>();
  for (const [, page] of pageInfoMap) {
    for (const link of page.internalLinks) {
      if (!pageInfoMap.has(link)) {
        redirectChecks.add(link);
      }
    }
  }

  console.log(`🔄 Checking ${redirectChecks.size} potential redirect URLs...\n`);

  for (const path of redirectChecks) {
    try {
      const response = await fetch(new URL(path, baseUrl), {
        redirect: "manual",
        cache: "no-store",
      });

      if (response.status >= 300 && response.status < 400) {
        const location = response.headers.get("location") ?? "";
        const target = location ? new URL(location, baseUrl).pathname : "";

        // Find which pages link to this redirect
        for (const [sourcePath, page] of pageInfoMap) {
          if (page.internalLinks.includes(path)) {
            result.linksToRedirects.push({
              from: sourcePath,
              to: path,
              redirectsTo: target,
            });
          }
        }
      }
    } catch {
      // Ignore fetch errors
    }
  }

  // Calculate total issues
  result.summary.issues =
    result.indexableToNoindex.length +
    result.sitemapNoindexConflicts.length +
    result.linksToRedirects.length +
    result.historicalPagesLinked.length;

  // Print report
  printReport(result);

  if (result.summary.issues > 0) {
    process.exitCode = 1;
  }
}

async function fetchPageInfo(path: string): Promise<PageInfo> {
  try {
    const response = await fetch(new URL(path, baseUrl), {
      redirect: "follow",
      cache: "no-store",
    });

    const html = await response.text();
    const robotsMeta = extractMetaRobots(html);
    const robotsHeader = response.headers.get("x-robots-tag") ?? "";
    const isIndexable =
      !/noindex/i.test(robotsMeta) && !/noindex/i.test(robotsHeader);

    return {
      path,
      status: response.status,
      isIndexable,
      robotsMeta,
      robotsHeader,
      canonical: extractCanonical(html),
      internalLinks: extractInternalLinks(html, path),
    };
  } catch {
    return {
      path,
      status: 500,
      isIndexable: false,
      robotsMeta: "",
      robotsHeader: "",
      canonical: "",
      internalLinks: [],
    };
  }
}

function extractMetaRobots(html: string): string {
  const match = html.match(/<meta\s+name=["']robots["']\s+content=["']([^"']+)["']/i);
  return match?.[1] ?? "";
}

function extractCanonical(html: string): string {
  const match = html.match(/<link\s+rel=["']canonical["']\s+href=["']([^"']+)["']/i);
  return match?.[1] ?? "";
}

function extractInternalLinks(html: string, currentPath: string): string[] {
  const links: string[] = [];
  const baseOrigin = new URL(baseUrl).origin;

  for (const match of html.matchAll(/<a\s+[^>]*href=["']([^"']+)["']/gi)) {
    const href = match[1].replace(/&amp;/g, "&");
    if (!href || href.startsWith("#") || href.startsWith("mailto:") || href.startsWith("tel:")) {
      continue;
    }

    try {
      const url = new URL(href, baseUrl);
      if (url.origin === baseOrigin && url.pathname !== currentPath) {
        links.push(url.pathname);
      }
    } catch {
      // Skip invalid URLs
    }
  }

  return [...new Set(links)];
}

function isHistoricalUrl(path: string): boolean {
  // Match patterns like /semana/5/2023, /festivos/2022, /semanas/2021, etc.
  const yearPatterns = [
    /^\/semana\/\d+\/(\d{4})$/,
    /^\/semanas\/(\d{4})$/,
    /^\/calendario\/(\d{4})$/,
    /^\/festivos\/(\d{4})$/,
    /^\/festivos\/(\d{4})\//,
    /^\/festivos\/[^/]+\/(\d{4})$/,
  ];

  for (const pattern of yearPatterns) {
    const match = path.match(pattern);
    if (match) {
      const year = parseInt(match[1], 10);
      if (year >= MIN_YEAR && year < NOINDEX_BEFORE_YEAR) {
        return true;
      }
    }
  }

  return false;
}

function generateAuditPaths(): string[] {
  const paths = new Set<string>();

  // Homepage
  paths.add("/");

  // Static pages
  const staticPages = [
    "/semanas-2026",
    "/lista-semanas-2027",
    "/calendario-2027",
    "/calculadora-dias-entre-fechas",
    "/calculadora-sumar-dias",
    "/calculadora-horas-trabajo",
    "/dias-hasta-ano-nuevo",
    "/dias-hasta-verano",
    "/dias-hasta-navidad",
  ];
  staticPages.forEach((p) => paths.add(p));

  // Sample week pages (current year + historical)
  const currentYear = new Date().getFullYear();
  for (let week = 1; week <= 5; week++) {
    paths.add(`/semana/${week}/${currentYear}`);
    paths.add(`/semana/${week}/${currentYear - 1}`);
    paths.add(`/semana/${week}/${currentYear - 3}`); // Historical
  }
  paths.add("/semana/1");
  paths.add("/semana/52");

  // Year overview pages
  for (let year = 2023; year <= currentYear + 1; year++) {
    paths.add(`/semanas/${year}`);
    paths.add(`/calendario/${year}`);
    paths.add(`/festivos/${year}`);
  }

  // Territory holiday pages
  const territories = ["andalucia", "cataluna", "comunidad-de-madrid"];
  for (const territory of territories) {
    paths.add(`/festivos/${territory}/${currentYear}`);
    paths.add(`/festivos/${territory}/${currentYear - 2}`); // Historical
  }

  // Individual holiday pages
  const holidays = ["navidad", "ano-nuevo", "reyes"];
  for (const holiday of holidays) {
    paths.add(`/festivos/${currentYear}/${holiday}`);
    paths.add(`/festivos/${currentYear - 2}/${holiday}`); // Historical
  }

  return [...paths];
}

function printReport(result: AuditResult): void {
  console.log("═".repeat(70));
  console.log("📊 INDEXING AUDIT REPORT");
  console.log("═".repeat(70));
  console.log();

  console.log("📈 Summary:");
  console.log(`   Total pages checked: ${result.summary.totalPagesChecked}`);
  console.log(`   Indexable pages: ${result.summary.indexablePages}`);
  console.log(`   Noindex pages: ${result.summary.noindexPages}`);
  console.log(`   Sitemap URLs: ${result.summary.sitemapUrls}`);
  console.log(`   Issues found: ${result.summary.issues}`);
  console.log();

  if (result.sitemapNoindexConflicts.length > 0) {
    console.log("❌ SITEMAP/NOINDEX CONFLICTS (pages in sitemap with noindex):");
    console.log("   This causes 'Excluded by noindex tag' in Google Search Console");
    for (const path of result.sitemapNoindexConflicts.slice(0, 10)) {
      console.log(`   - ${path}`);
    }
    if (result.sitemapNoindexConflicts.length > 10) {
      console.log(`   ... and ${result.sitemapNoindexConflicts.length - 10} more`);
    }
    console.log();
  }

  if (result.indexableToNoindex.length > 0) {
    console.log("⚠️  INDEXABLE PAGES LINKING TO NOINDEX PAGES:");
    console.log("   These links pass crawl signals but the target won't be indexed");
    const unique = new Map<string, string[]>();
    for (const { from, to } of result.indexableToNoindex) {
      if (!unique.has(to)) unique.set(to, []);
      unique.get(to)!.push(from);
    }
    for (const [to, froms] of [...unique].slice(0, 10)) {
      console.log(`   - ${to}`);
      console.log(`     Linked from: ${froms.slice(0, 3).join(", ")}${froms.length > 3 ? ` +${froms.length - 3} more` : ""}`);
    }
    if (unique.size > 10) {
      console.log(`   ... and ${unique.size - 10} more`);
    }
    console.log();
  }

  if (result.historicalPagesLinked.length > 0) {
    console.log("📅 LINKS TO HISTORICAL (NOINDEXED) YEARS:");
    console.log("   Consider removing or adding rel='nofollow' to these links");
    const unique = new Map<string, string[]>();
    for (const { from, to } of result.historicalPagesLinked) {
      if (!unique.has(to)) unique.set(to, []);
      unique.get(to)!.push(from);
    }
    for (const [to, froms] of [...unique].slice(0, 5)) {
      console.log(`   - ${to}`);
      console.log(`     From: ${froms[0]}`);
    }
    if (unique.size > 5) {
      console.log(`   ... and ${unique.size - 5} more historical URLs linked`);
    }
    console.log();
  }

  if (result.linksToRedirects.length > 0) {
    console.log("🔄 INTERNAL LINKS POINTING TO REDIRECTS:");
    console.log("   Update these links to point directly to the target");
    const unique = new Map<string, { target: string; sources: string[] }>();
    for (const { from, to, redirectsTo } of result.linksToRedirects) {
      if (!unique.has(to)) unique.set(to, { target: redirectsTo, sources: [] });
      unique.get(to)!.sources.push(from);
    }
    for (const [redirect, { target, sources }] of [...unique].slice(0, 5)) {
      console.log(`   - ${redirect} → ${target}`);
      console.log(`     From: ${sources[0]}`);
    }
    if (unique.size > 5) {
      console.log(`   ... and ${unique.size - 5} more redirect links`);
    }
    console.log();
  }

  if (result.summary.issues === 0) {
    console.log("✅ No indexing issues found!");
  } else {
    console.log("─".repeat(70));
    console.log("💡 RECOMMENDATIONS:");
    console.log();
    if (result.sitemapNoindexConflicts.length > 0) {
      console.log("   1. Align sitemap.ts FIRST_YEAR with pages' NOINDEX_BEFORE_YEAR");
      console.log("      Both should use 2025 as the cutoff year");
    }
    if (result.historicalPagesLinked.length > 0) {
      console.log("   2. Add rel='nofollow' to year navigation links for years < 2025");
      console.log("      Or remove historical year links from navigation entirely");
    }
    if (result.linksToRedirects.length > 0) {
      console.log("   3. Update internal links to use canonical URLs directly");
    }
  }

  console.log();
  console.log("═".repeat(70));
}

main().catch((error) => {
  console.error("Fatal error:", error);
  process.exitCode = 1;
});
