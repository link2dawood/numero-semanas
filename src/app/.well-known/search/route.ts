/**
 * Search for Agents endpoint.
 * Returns search results as markdown for AI agents.
 * @see https://developers.cloudflare.com/ai-search/how-to/search-for-agents/
 */

import { NextRequest, NextResponse } from "next/server";
import { searchIndex, formatResultsAsMarkdown } from "@/lib/search-index";
import { SITE_URL } from "@/lib/site";

export const runtime = "edge";

/**
 * Handle GET requests to /.well-known/search
 * Query parameter: q (required)
 */
export async function GET(request: NextRequest): Promise<NextResponse> {
  const query = request.nextUrl.searchParams.get("q");

  // Missing query parameter
  if (!query || query.trim() === "") {
    const errorMarkdown = `# Búsqueda de NumeroSemanas

Este endpoint permite buscar contenido en el sitio.

## Uso

\`\`\`
GET ${SITE_URL}/.well-known/search?q={consulta}
\`\`\`

## Ejemplo

\`\`\`
GET ${SITE_URL}/.well-known/search?q=festivos%202027
\`\`\`

## Parámetros

- **q** (requerido): Término de búsqueda codificado en URL

## Respuesta

Resultados en formato Markdown con:
- Título y enlace a cada página
- Descripción del contenido
- Categoría y puntuación de relevancia
`;

    return new NextResponse(errorMarkdown, {
      status: 200,
      headers: {
        "Content-Type": "text/markdown; charset=utf-8",
        "Accept-Query": "q",
        "Vary": "Accept",
        "Cache-Control": "public, max-age=60",
      },
    });
  }

  // Perform search
  const results = searchIndex(query, 15);
  const markdown = formatResultsAsMarkdown(query, results);

  return new NextResponse(markdown, {
    status: 200,
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
      "Accept-Query": "q",
      "Vary": "Accept",
      "Cache-Control": "public, max-age=300",
    },
  });
}
