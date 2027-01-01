/**
 * API Catalog endpoint per RFC 9727.
 * Returns a linkset+json document listing available APIs.
 * @see https://www.rfc-editor.org/rfc/rfc9727
 * @see https://www.rfc-editor.org/rfc/rfc9264
 */

import { NextResponse } from "next/server";
import { SITE_URL } from "@/lib/site";

export const runtime = "edge";

/**
 * RFC 9727 API Catalog response.
 * Each entry in the linkset array describes an API with:
 * - anchor: The API's base URL
 * - service-desc: Link to machine-readable API description (OpenAPI)
 * - service-doc: Link to human-readable documentation
 * - status: Link to health/status endpoint
 */
interface LinksetEntry {
  anchor: string;
  "service-desc"?: Array<{ href: string; type?: string }>;
  "service-doc"?: Array<{ href: string; type?: string }>;
  status?: Array<{ href: string }>;
  "api-catalog"?: Array<{ href: string }>;
}

interface LinksetResponse {
  linkset: LinksetEntry[];
}

export function GET(): NextResponse<LinksetResponse> {
  const catalog: LinksetResponse = {
    linkset: [
      // Week Number API
      {
        anchor: `${SITE_URL}/api/v1/semana`,
        "service-desc": [
          {
            href: `${SITE_URL}/.well-known/openapi/semana.json`,
            type: "application/openapi+json",
          },
        ],
        "service-doc": [
          {
            href: `${SITE_URL}/api/v1/semana`,
            type: "text/html",
          },
        ],
      },
      // Holidays API
      {
        anchor: `${SITE_URL}/api/v1/festivos`,
        "service-desc": [
          {
            href: `${SITE_URL}/.well-known/openapi/festivos.json`,
            type: "application/openapi+json",
          },
        ],
        "service-doc": [
          {
            href: `${SITE_URL}/api/v1/festivos`,
            type: "text/html",
          },
        ],
      },
      // Search for Agents endpoint
      {
        anchor: `${SITE_URL}/.well-known/search`,
        "service-doc": [
          {
            href: `${SITE_URL}/.well-known/search`,
            type: "text/markdown",
          },
        ],
      },
      // PDF Generation API
      {
        anchor: `${SITE_URL}/api/pdf/semanas`,
        "service-doc": [
          {
            href: `${SITE_URL}/lista-semanas-2027`,
            type: "text/html",
          },
        ],
      },
      // ICS Calendar API
      {
        anchor: `${SITE_URL}/api/ics`,
        "service-doc": [
          {
            href: `${SITE_URL}/calendario-2027`,
            type: "text/html",
          },
        ],
      },
      // Reference to the AI catalog for additional metadata
      {
        anchor: SITE_URL,
        "api-catalog": [
          {
            href: `${SITE_URL}/.well-known/ai-catalog.json`,
          },
        ],
      },
    ],
  };

  return NextResponse.json(catalog, {
    status: 200,
    headers: {
      "Content-Type": "application/linkset+json",
      "Cache-Control": "public, max-age=86400",
      "Vary": "Accept",
    },
  });
}
