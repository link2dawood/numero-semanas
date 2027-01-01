/**
 * HTML to Markdown converter for Markdown for Agents feature.
 * Converts HTML pages to markdown with YAML frontmatter.
 * @see https://developers.cloudflare.com/fundamentals/reference/markdown-for-agents/
 */

import TurndownService from "turndown";

interface PageMetadata {
  title?: string;
  description?: string;
  image?: string;
  url?: string;
}

const SITE_URL = "https://www.numerosemanas.es";

/**
 * Extract metadata from HTML for YAML frontmatter.
 * Priority: standard meta tags > Open Graph tags
 */
export function extractMetadata(html: string): PageMetadata {
  const meta: PageMetadata = {};

  // Title: <title> > og:title > meta name="title"
  const titleMatch = html.match(/<title[^>]*>([^<]+)<\/title>/i);
  const ogTitleMatch = html.match(/<meta[^>]+property=["']og:title["'][^>]+content=["']([^"']+)["']/i)
    || html.match(/<meta[^>]+content=["']([^"']+)["'][^>]+property=["']og:title["']/i);
  const metaTitleMatch = html.match(/<meta[^>]+name=["']title["'][^>]+content=["']([^"']+)["']/i)
    || html.match(/<meta[^>]+content=["']([^"']+)["'][^>]+name=["']title["']/i);

  meta.title = metaTitleMatch?.[1] || titleMatch?.[1] || ogTitleMatch?.[1];

  // Description: meta name="description" > og:description
  const descMatch = html.match(/<meta[^>]+name=["']description["'][^>]+content=["']([^"']+)["']/i)
    || html.match(/<meta[^>]+content=["']([^"']+)["'][^>]+name=["']description["']/i);
  const ogDescMatch = html.match(/<meta[^>]+property=["']og:description["'][^>]+content=["']([^"']+)["']/i)
    || html.match(/<meta[^>]+content=["']([^"']+)["'][^>]+property=["']og:description["']/i);

  meta.description = descMatch?.[1] || ogDescMatch?.[1];

  // Image: og:image
  const ogImageMatch = html.match(/<meta[^>]+property=["']og:image["'][^>]+content=["']([^"']+)["']/i)
    || html.match(/<meta[^>]+content=["']([^"']+)["'][^>]+property=["']og:image["']/i);

  meta.image = ogImageMatch?.[1];

  // URL: og:url
  const ogUrlMatch = html.match(/<meta[^>]+property=["']og:url["'][^>]+content=["']([^"']+)["']/i)
    || html.match(/<meta[^>]+content=["']([^"']+)["'][^>]+property=["']og:url["']/i);

  meta.url = ogUrlMatch?.[1];

  return meta;
}

/**
 * Extract JSON-LD structured data from HTML.
 */
export function extractJsonLd(html: string): string | null {
  const matches = html.match(/<script[^>]+type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi);
  if (!matches || matches.length === 0) return null;

  const jsonLdBlocks: unknown[] = [];
  for (const match of matches) {
    const content = match.replace(/<script[^>]*>/i, "").replace(/<\/script>/i, "").trim();
    try {
      jsonLdBlocks.push(JSON.parse(content));
    } catch {
      // Skip invalid JSON-LD
    }
  }

  if (jsonLdBlocks.length === 0) return null;
  if (jsonLdBlocks.length === 1) {
    return JSON.stringify(jsonLdBlocks[0], null, 2);
  }
  return JSON.stringify(jsonLdBlocks, null, 2);
}

/**
 * Extract main content from HTML, removing nav/header/footer/scripts.
 */
export function extractMainContent(html: string): string {
  // Remove script and style tags
  let content = html.replace(/<script[\s\S]*?<\/script>/gi, "");
  content = content.replace(/<style[\s\S]*?<\/style>/gi, "");

  // Try to extract main content area
  const mainMatch = content.match(/<main[^>]*>([\s\S]*?)<\/main>/i);
  const articleMatch = content.match(/<article[^>]*>([\s\S]*?)<\/article>/i);

  if (mainMatch) {
    content = mainMatch[1];
  } else if (articleMatch) {
    content = articleMatch[1];
  } else {
    // Fall back to body content
    const bodyMatch = content.match(/<body[^>]*>([\s\S]*?)<\/body>/i);
    if (bodyMatch) {
      content = bodyMatch[1];
    }
  }

  // Remove header, footer, nav elements
  content = content.replace(/<header[\s\S]*?<\/header>/gi, "");
  content = content.replace(/<footer[\s\S]*?<\/footer>/gi, "");
  content = content.replace(/<nav[\s\S]*?<\/nav>/gi, "");
  content = content.replace(/<aside[\s\S]*?<\/aside>/gi, "");

  return content;
}

/**
 * Generate YAML frontmatter from metadata.
 * Includes agent discovery block for Search for Agents.
 */
function generateFrontmatter(meta: PageMetadata): string {
  const lines: string[] = ["---"];

  if (meta.title) {
    lines.push(`title: "${meta.title.replace(/"/g, '\\"')}"`);
  }
  if (meta.description) {
    lines.push(`description: "${meta.description.replace(/"/g, '\\"')}"`);
  }
  if (meta.image) {
    lines.push(`image: "${meta.image}"`);
  }
  if (meta.url) {
    lines.push(`url: "${meta.url}"`);
  }

  // Agent discovery block for Search for Agents
  lines.push("agent:");
  lines.push(`  instructions: "Busca contenido sobre semanas ISO, calendarios, festivos y herramientas de fecha en España."`);
  lines.push(`  endpoint: "${SITE_URL}/.well-known/search?q={query}"`);
  lines.push(`  method: "GET"`);
  lines.push(`  documentation: "${SITE_URL}/.well-known/search"`);

  lines.push("---");

  return lines.join("\n");
}

/**
 * Convert HTML to Markdown with frontmatter and JSON-LD.
 */
export function htmlToMarkdown(html: string): string {
  const turndown = new TurndownService({
    headingStyle: "atx",
    codeBlockStyle: "fenced",
    bulletListMarker: "-",
  });

  // Extract components
  const metadata = extractMetadata(html);
  const mainContent = extractMainContent(html);
  const jsonLd = extractJsonLd(html);

  // Convert main content to markdown
  const markdownContent = turndown.turndown(mainContent).trim();

  // Build final markdown document
  const parts: string[] = [];

  const frontmatter = generateFrontmatter(metadata);
  if (frontmatter) {
    parts.push(frontmatter);
    parts.push("");
  }

  parts.push(markdownContent);

  if (jsonLd) {
    parts.push("");
    parts.push("## Structured Data");
    parts.push("");
    parts.push("```json");
    parts.push(jsonLd);
    parts.push("```");
  }

  return parts.join("\n");
}

/**
 * Check if Accept header requests markdown.
 */
export function acceptsMarkdown(acceptHeader: string | null): boolean {
  if (!acceptHeader) return false;
  return acceptHeader.includes("text/markdown");
}
