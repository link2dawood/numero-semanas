/**
 * Markdown for Agents API endpoint.
 * Fetches the HTML page and returns its markdown representation.
 * @see https://developers.cloudflare.com/fundamentals/reference/markdown-for-agents/
 */

import { NextRequest, NextResponse } from "next/server";
import { htmlToMarkdown } from "@/lib/markdown-converter";

export const runtime = "edge";

/**
 * Handle markdown conversion requests.
 * The middleware rewrites requests with Accept: text/markdown to this endpoint.
 */
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ path: string[] }> }
): Promise<NextResponse> {
  const { path } = await params;
  const targetPath = "/" + (path?.join("/") || "");

  // Build the URL for the original HTML page
  const url = new URL(targetPath, request.nextUrl.origin);
  url.searchParams.set("_format", "html"); // Signal to middleware to skip rewrite

  try {
    // Fetch the HTML version of the page
    const response = await fetch(url.toString(), {
      headers: {
        Accept: "text/html",
        "User-Agent": request.headers.get("User-Agent") || "NumeroSemanas-MarkdownConverter/1.0",
      },
    });

    if (!response.ok) {
      return new NextResponse(`Page not found: ${targetPath}`, {
        status: response.status,
        headers: {
          "Content-Type": "text/plain; charset=utf-8",
          "Vary": "Accept",
        },
      });
    }

    const html = await response.text();

    // Convert HTML to Markdown
    const markdown = htmlToMarkdown(html);

    // Return markdown response with proper headers
    return new NextResponse(markdown, {
      status: 200,
      headers: {
        "Content-Type": "text/markdown; charset=utf-8",
        "Vary": "Accept",
        "Cache-Control": response.headers.get("Cache-Control") || "public, max-age=3600",
        // Pass through security headers
        ...(response.headers.get("Strict-Transport-Security") && {
          "Strict-Transport-Security": response.headers.get("Strict-Transport-Security")!,
        }),
      },
    });
  } catch (error) {
    console.error("Markdown conversion error:", error);
    return new NextResponse("Internal server error during markdown conversion", {
      status: 500,
      headers: {
        "Content-Type": "text/plain; charset=utf-8",
        "Vary": "Accept",
      },
    });
  }
}
