/**
 * ARD (Agentic Resource Discovery) manifest.
 * Serves the ai-catalog.json with proper Content-Type and CORS headers.
 * @see https://agenticresourcediscovery.org/
 * @see https://github.com/ards-project/ard-spec
 */

import { NextResponse } from "next/server";
import { SITE_URL } from "@/lib/site";

export const runtime = "edge";

const DOMAIN = "numerosemanas.es";

interface ARDEntry {
  id: string;
  type: string;
  url?: string;
  data?: unknown;
  displayName: string;
  description?: string;
  representativeQueries?: string[];
}

interface ARDManifest {
  specVersion: string;
  host?: {
    name: string;
    description: string;
    homepage: string;
    language: string;
  };
  entries: ARDEntry[];
}

export function GET(): NextResponse<ARDManifest> {
  const manifest: ARDManifest = {
    specVersion: "1.0",
    host: {
      name: "NumeroSemanas",
      description: "Sitio de referencia para números de semana ISO 8601 y días festivos en España",
      homepage: SITE_URL,
      language: "es",
    },
    entries: [
      // OpenAPI spec for Week Number API
      {
        id: `urn:air:${DOMAIN}:semana-api:openapi`,
        type: "application/openapi+json",
        url: `${SITE_URL}/.well-known/openapi/semana.json`,
        displayName: "Semana API - OpenAPI",
        description: "API para obtener el número de semana ISO 8601 de cualquier fecha",
        representativeQueries: [
          "¿Qué semana es el 1 de enero de 2027?",
          "Número de semana para una fecha",
          "Calcular semana ISO 8601",
          "¿En qué semana cae Navidad?",
        ],
      },
      // OpenAPI spec for Holidays API
      {
        id: `urn:air:${DOMAIN}:festivos-api:openapi`,
        type: "application/openapi+json",
        url: `${SITE_URL}/.well-known/openapi/festivos.json`,
        displayName: "Festivos API - OpenAPI",
        description: "API para obtener los días festivos nacionales de España",
        representativeQueries: [
          "¿Cuáles son los festivos de 2027 en España?",
          "Lista de días festivos nacionales",
          "¿Cuándo es Semana Santa 2027?",
          "Festivos oficiales del BOE",
        ],
      },
      // API Catalog (RFC 9727 linkset)
      {
        id: `urn:air:${DOMAIN}:api-catalog:linkset`,
        type: "application/linkset+json",
        url: `${SITE_URL}/.well-known/api-catalog`,
        displayName: "API Catalog",
        description: "Catálogo de APIs disponibles según RFC 9727",
        representativeQueries: [
          "¿Qué APIs tiene NumeroSemanas?",
          "Descubrir APIs disponibles",
          "Endpoints del sitio",
        ],
      },
      // Search for Agents endpoint
      {
        id: `urn:air:${DOMAIN}:search:endpoint`,
        type: "text/markdown",
        url: `${SITE_URL}/.well-known/search`,
        displayName: "Búsqueda del sitio",
        description: "Endpoint de búsqueda que devuelve resultados en Markdown",
        representativeQueries: [
          "Buscar semanas en NumeroSemanas",
          "¿Cómo busco contenido en el sitio?",
          "Encontrar información sobre festivos",
          "Buscar calendarios",
        ],
      },
      // Agent Skills Index
      {
        id: `urn:air:${DOMAIN}:agent-skills:index`,
        type: "application/json",
        url: `${SITE_URL}/.well-known/agent-skills/index.json`,
        displayName: "Agent Skills Discovery",
        description: "Índice de habilidades disponibles para agentes AI",
        representativeQueries: [
          "¿Qué habilidades ofrece NumeroSemanas?",
          "Skills para agentes AI",
          "Capacidades del sitio para AI",
        ],
      },
      // Sitemap
      {
        id: `urn:air:${DOMAIN}:sitemap:xml`,
        type: "application/xml",
        url: `${SITE_URL}/sitemap.xml`,
        displayName: "Sitemap",
        description: "Mapa del sitio con todas las URLs disponibles",
        representativeQueries: [
          "¿Qué páginas tiene NumeroSemanas?",
          "Listar todas las URLs",
          "Estructura del sitio",
        ],
      },
      // ICS Calendar
      {
        id: `urn:air:${DOMAIN}:calendar:ics`,
        type: "text/calendar",
        url: `${SITE_URL}/api/ics/semanas-2027.ics`,
        displayName: "Calendario ICS 2027",
        description: "Calendario de semanas 2027 en formato iCalendar",
        representativeQueries: [
          "Descargar calendario de semanas",
          "Calendario iCal 2027",
          "Importar semanas a mi calendario",
        ],
      },
    ],
  };

  return NextResponse.json(manifest, {
    status: 200,
    headers: {
      "Content-Type": "application/ai-catalog+json",
      "Access-Control-Allow-Origin": "*",
      "Cache-Control": "public, max-age=86400",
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
