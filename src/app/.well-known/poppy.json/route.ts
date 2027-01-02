/**
 * Personal Agent Protocol (Poppy) discovery manifest.
 * @see https://personalagentprotocol.org/docs/1.0/spec#discovery
 */

import { NextResponse } from "next/server";
import { SITE_URL } from "@/lib/site";

export const runtime = "edge";

interface PoppyManifest {
  protocol_version: string;
  organization: {
    name: string;
    domain: string;
    description?: string;
    logo_url?: string;
  };
  apis?: Array<{
    name: string;
    description: string;
    endpoint: string;
    documentation?: string;
  }>;
  web?: {
    homepage: string;
    search_endpoint?: string;
    sitemap?: string;
  };
}

export function GET(): NextResponse<PoppyManifest> {
  const manifest: PoppyManifest = {
    protocol_version: "1.0",
    organization: {
      name: "NumeroSemanas",
      domain: "www.numerosemanas.es",
      description: "Sitio de referencia para números de semana ISO 8601 y días festivos en España",
    },
    apis: [
      {
        name: "Semana API",
        description: "Obtiene el número de semana ISO 8601 para cualquier fecha",
        endpoint: `${SITE_URL}/api/v1/semana`,
        documentation: `${SITE_URL}/.well-known/openapi/semana.json`,
      },
      {
        name: "Festivos API",
        description: "Lista de días festivos nacionales de España",
        endpoint: `${SITE_URL}/api/v1/festivos`,
        documentation: `${SITE_URL}/.well-known/openapi/festivos.json`,
      },
      {
        name: "Búsqueda",
        description: "Búsqueda de contenido del sitio en formato Markdown",
        endpoint: `${SITE_URL}/.well-known/search`,
      },
    ],
    web: {
      homepage: SITE_URL,
      search_endpoint: `${SITE_URL}/.well-known/search?q={query}`,
      sitemap: `${SITE_URL}/sitemap.xml`,
    },
  };

  return NextResponse.json(manifest, {
    status: 200,
    headers: {
      "Content-Type": "application/json",
      "Cache-Control": "public, max-age=86400",
      "Access-Control-Allow-Origin": "*",
    },
  });
}

export function OPTIONS() {
  return new Response(null, {
    status: 204,
    headers: {
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Methods": "GET, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type",
    },
  });
}
