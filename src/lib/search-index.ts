/**
 * Search index for Search for Agents endpoint.
 * Provides searchable content entries for the site.
 */

import { FIRST_LISTED_YEAR, LAST_LISTED_YEAR, PLANNING_YEARS, SITE_URL } from "./site";
import { TERRITORIES } from "./holidays";

export interface SearchEntry {
  url: string;
  title: string;
  description: string;
  keywords: string[];
  category: string;
}

/**
 * Build the search index with all searchable pages.
 */
export function buildSearchIndex(): SearchEntry[] {
  const entries: SearchEntry[] = [];

  // Home page
  entries.push({
    url: "/",
    title: "NumeroSemanas - Número de semana actual",
    description: "Consulta el número de semana actual en España según ISO 8601. Calendarios, festivos y herramientas de fecha.",
    keywords: ["semana actual", "número de semana", "iso 8601", "calendario", "españa"],
    category: "principal",
  });

  // Week pages (semana 1-53)
  for (let week = 1; week <= 53; week++) {
    entries.push({
      url: `/semana/${week}`,
      title: `Semana ${week} - Número de semana ISO`,
      description: `Información sobre la semana ${week} del año. Fechas, días y calendario semanal ISO 8601.`,
      keywords: [`semana ${week}`, "número de semana", "calendario semanal", "iso 8601"],
      category: "semanas",
    });
  }

  // Week list pages by year
  for (let year = FIRST_LISTED_YEAR; year <= LAST_LISTED_YEAR; year++) {
    const url = year === 2026 ? "/semanas-2026" : `/semanas/${year}`;
    entries.push({
      url,
      title: `Semanas ${year} - Lista completa de semanas ISO`,
      description: `Todas las semanas del año ${year} con sus fechas de inicio y fin según el estándar ISO 8601.`,
      keywords: [`semanas ${year}`, "lista de semanas", "calendario anual", `año ${year}`],
      category: "semanas",
    });
  }

  // Calendar pages by year
  for (let year = FIRST_LISTED_YEAR; year <= LAST_LISTED_YEAR; year++) {
    const url = year === 2027 ? "/calendario-2027" : `/calendario/${year}`;
    entries.push({
      url,
      title: `Calendario ${year} - Calendario anual de España`,
      description: `Calendario completo de ${year} con festivos nacionales, números de semana ISO y días laborables.`,
      keywords: [`calendario ${year}`, "calendario anual", `festivos ${year}`, "calendario españa"],
      category: "calendarios",
    });
  }

  // Holiday pages by year
  for (let year = FIRST_LISTED_YEAR; year <= LAST_LISTED_YEAR; year++) {
    entries.push({
      url: `/festivos/${year}`,
      title: `Festivos ${year} - Días festivos nacionales de España`,
      description: `Calendario de festivos nacionales de España en ${year}. Días no laborables oficiales.`,
      keywords: [`festivos ${year}`, "días festivos", "festivos nacionales", `calendario ${year}`],
      category: "festivos",
    });
  }

  // Regional holiday pages
  for (const territory of TERRITORIES) {
    for (let year = FIRST_LISTED_YEAR; year <= 2028; year++) {
      entries.push({
        url: `/festivos/${year}/${territory.slug}`,
        title: `Festivos ${year} ${territory.name}`,
        description: `Calendario de festivos de ${territory.name} en ${year}. Días no laborables autonómicos y nacionales.`,
        keywords: [`festivos ${territory.name.toLowerCase()}`, `festivos ${year}`, territory.slug, "festivos autonómicos"],
        category: "festivos",
      });
    }
  }

  // Working days pages
  for (const year of PLANNING_YEARS) {
    entries.push({
      url: `/dias-laborables-${year}`,
      title: `Días laborables ${year} - Días hábiles en España`,
      description: `Número total de días laborables en ${year}. Desglose por meses, trimestres y semestres.`,
      keywords: [`días laborables ${year}`, "días hábiles", `jornadas ${year}`, "calendario laboral"],
      category: "planificación",
    });
  }

  // Bridge days pages
  for (const year of PLANNING_YEARS) {
    entries.push({
      url: `/puentes-${year}`,
      title: `Puentes ${year} - Días puente en España`,
      description: `Puentes y días puente en ${year}. Oportunidades para alargar los festivos con días libres.`,
      keywords: [`puentes ${year}`, "días puente", "festivos largos", "vacaciones"],
      category: "planificación",
    });
  }

  // Clock change pages
  for (const year of PLANNING_YEARS) {
    entries.push({
      url: `/cambio-horario-${year}`,
      title: `Cambio de hora ${year} - Horario de verano e invierno`,
      description: `Fechas del cambio de hora en ${year}. Cuándo se adelanta y se atrasa el reloj en España.`,
      keywords: [`cambio de hora ${year}`, "horario de verano", "horario de invierno", "adelantar reloj"],
      category: "planificación",
    });
  }

  // Moon phases pages
  for (let year = 2027; year <= 2036; year++) {
    entries.push({
      url: `/fases-lunares-${year}`,
      title: `Fases lunares ${year} - Calendario lunar`,
      description: `Calendario de fases lunares de ${year}. Luna llena, luna nueva, cuarto creciente y cuarto menguante.`,
      keywords: [`fases lunares ${year}`, "luna llena", "luna nueva", "calendario lunar"],
      category: "lunar",
    });
  }

  // Calculator pages
  entries.push({
    url: "/calculadora-dias-entre-fechas",
    title: "Calculadora de días entre fechas",
    description: "Calcula el número de días entre dos fechas. Incluye días naturales, laborables y semanas.",
    keywords: ["calculadora días", "días entre fechas", "diferencia de fechas", "contar días"],
    category: "herramientas",
  });

  entries.push({
    url: "/calculadora-sumar-dias",
    title: "Calculadora de sumar días a una fecha",
    description: "Suma o resta días a una fecha. Calcula fechas futuras o pasadas fácilmente.",
    keywords: ["sumar días", "añadir días", "fecha futura", "calculadora fecha"],
    category: "herramientas",
  });

  entries.push({
    url: "/calculadora-horas-trabajo",
    title: "Calculadora de horas de trabajo",
    description: "Calcula las horas trabajadas entre dos momentos. Control de jornada laboral.",
    keywords: ["horas trabajo", "calculadora horas", "jornada laboral", "control horario"],
    category: "herramientas",
  });

  entries.push({
    url: "/planificador-vacaciones",
    title: "Planificador de vacaciones",
    description: "Planifica tus vacaciones aprovechando puentes y festivos. Optimiza tus días libres.",
    keywords: ["planificador vacaciones", "vacaciones", "días libres", "puentes"],
    category: "herramientas",
  });

  entries.push({
    url: "/planificador-proyectos",
    title: "Planificador de proyectos",
    description: "Planifica proyectos con semanas ISO. Calendario de hitos y entregables.",
    keywords: ["planificador proyectos", "gestión proyectos", "semanas iso", "calendario proyecto"],
    category: "herramientas",
  });

  // Countdown pages
  entries.push({
    url: "/dias-hasta-navidad",
    title: "Días hasta Navidad",
    description: "Cuenta atrás hasta Navidad. Cuántos días faltan para el 25 de diciembre.",
    keywords: ["días hasta navidad", "cuenta atrás navidad", "navidad", "25 diciembre"],
    category: "herramientas",
  });

  entries.push({
    url: "/dias-hasta-ano-nuevo",
    title: "Días hasta Año Nuevo",
    description: "Cuenta atrás hasta Año Nuevo. Cuántos días faltan para el 1 de enero.",
    keywords: ["días hasta año nuevo", "cuenta atrás", "nochevieja", "1 enero"],
    category: "herramientas",
  });

  entries.push({
    url: "/dias-hasta-verano",
    title: "Días hasta verano",
    description: "Cuenta atrás hasta el verano. Cuántos días faltan para el solsticio de verano.",
    keywords: ["días hasta verano", "solsticio verano", "inicio verano", "21 junio"],
    category: "herramientas",
  });

  entries.push({
    url: "/cuantas-semanas-tiene-un-mes",
    title: "¿Cuántas semanas tiene un mes?",
    description: "Número de semanas por mes. Semanas completas e incompletas en cada mes del año.",
    keywords: ["semanas por mes", "semanas en un mes", "calendario mensual", "semanas"],
    category: "información",
  });

  return entries;
}

/**
 * Search the index for matching entries.
 * Returns entries sorted by relevance score.
 */
export function searchIndex(query: string, maxResults = 10): Array<SearchEntry & { score: number }> {
  const index = buildSearchIndex();
  const queryLower = query.toLowerCase().trim();
  const queryTerms = queryLower.split(/\s+/).filter(Boolean);

  if (queryTerms.length === 0) {
    return [];
  }

  const results: Array<SearchEntry & { score: number }> = [];

  for (const entry of index) {
    let score = 0;
    const titleLower = entry.title.toLowerCase();
    const descLower = entry.description.toLowerCase();
    const keywordsLower = entry.keywords.join(" ").toLowerCase();

    // Exact phrase match in title (highest score)
    if (titleLower.includes(queryLower)) {
      score += 100;
    }

    // Exact phrase match in description
    if (descLower.includes(queryLower)) {
      score += 50;
    }

    // Individual term matches
    for (const term of queryTerms) {
      if (titleLower.includes(term)) {
        score += 20;
      }
      if (descLower.includes(term)) {
        score += 10;
      }
      if (keywordsLower.includes(term)) {
        score += 15;
      }
    }

    // Year-specific boost
    const yearMatch = queryLower.match(/\b(20\d{2})\b/);
    if (yearMatch && entry.url.includes(yearMatch[1])) {
      score += 30;
    }

    // Week number boost
    const weekMatch = queryLower.match(/semana\s*(\d+)/i);
    if (weekMatch && entry.url.includes(`/semana/${weekMatch[1]}`)) {
      score += 50;
    }

    if (score > 0) {
      results.push({ ...entry, score });
    }
  }

  // Sort by score descending
  results.sort((a, b) => b.score - a.score);

  return results.slice(0, maxResults);
}

/**
 * Format search results as markdown.
 */
export function formatResultsAsMarkdown(
  query: string,
  results: Array<SearchEntry & { score: number }>
): string {
  const lines: string[] = [];

  lines.push("# Resultados de búsqueda");
  lines.push("");
  lines.push(`Consulta: "${query}"`);
  lines.push("");

  if (results.length === 0) {
    lines.push("No se encontraron resultados para esta búsqueda.");
    lines.push("");
    lines.push("## Sugerencias");
    lines.push("");
    lines.push("- Prueba con términos más generales");
    lines.push("- Busca por año (ej: \"festivos 2027\")");
    lines.push("- Busca por número de semana (ej: \"semana 12\")");
  } else {
    lines.push(`Se encontraron ${results.length} resultado${results.length === 1 ? "" : "s"}:`);
    lines.push("");

    for (const result of results) {
      const fullUrl = `${SITE_URL}${result.url}`;
      lines.push(`## [${result.title}](${fullUrl})`);
      lines.push("");
      lines.push(result.description);
      lines.push("");
      lines.push(`- **URL:** ${fullUrl}`);
      lines.push(`- **Categoría:** ${result.category}`);
      lines.push(`- **Relevancia:** ${Math.round(result.score)}`);
      lines.push("");
    }
  }

  return lines.join("\n");
}
