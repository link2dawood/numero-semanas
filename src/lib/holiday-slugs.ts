import { TERRITORIES, type Holiday } from "./holidays";
import { LAST_HOLIDAY_YEAR } from "./site";
import { formatLong } from "./weeks";

// Known holiday slugs with their canonical names
export const HOLIDAY_SLUGS: Record<string, { name: string; searchTerms: string[] }> = {
  "ano-nuevo": { name: "Año Nuevo", searchTerms: ["año nuevo", "1 enero"] },
  "reyes": { name: "Epifanía del Señor", searchTerms: ["reyes", "epifanía", "6 enero"] },
  "viernes-santo": { name: "Viernes Santo", searchTerms: ["viernes santo"] },
  "fiesta-del-trabajo": { name: "Fiesta del Trabajo", searchTerms: ["trabajo", "1 mayo"] },
  "asuncion": { name: "Asunción de la Virgen", searchTerms: ["asunción", "15 agosto"] },
  "fiesta-nacional": { name: "Fiesta Nacional de España", searchTerms: ["fiesta nacional", "12 octubre", "hispanidad"] },
  "todos-los-santos": { name: "Todos los Santos", searchTerms: ["todos los santos", "1 noviembre"] },
  "constitucion": { name: "Día de la Constitución Española", searchTerms: ["constitución", "6 diciembre"] },
  "inmaculada": { name: "Inmaculada Concepción", searchTerms: ["inmaculada", "8 diciembre"] },
  "navidad": { name: "Natividad del Señor", searchTerms: ["navidad", "natividad", "25 diciembre"] },
};

export function findHoliday(holidays: Holiday[], slug: string): Holiday | null {
  const slugInfo = HOLIDAY_SLUGS[slug];
  if (!slugInfo) return null;

  return holidays.find((h) =>
    h.name === slugInfo.name ||
    slugInfo.searchTerms.some((term) => h.name.toLowerCase().includes(term))
  ) ?? null;
}

/** Años con página propia por festivo, los mismos que publica el sitemap. */
const FIRST_HOLIDAY_PAGE_YEAR = 2025;
const LAST_HOLIDAY_PAGE_YEAR = LAST_HOLIDAY_YEAR;

/**
 * Página del festivo, o null si no existe. Un lunes sustitutivo lleva a la
 * página del festivo que cae en domingo.
 */
export function holidayPageHref(holiday: Pick<Holiday, "name" | "date">): string | null {
  const year = Number(holiday.date.slice(0, 4));
  if (year < FIRST_HOLIDAY_PAGE_YEAR || year > LAST_HOLIDAY_PAGE_YEAR) return null;
  const slug = Object.keys(HOLIDAY_SLUGS).find((key) => findHoliday([holiday as Holiday], key));
  return slug ? `/festivos/${year}/${slug}` : null;
}

/**
 * Frase sobre el lunes que sustituye a un festivo caído en domingo, o null si
 * no lo hay. Sin lista de comunidades en los datos, no se afirma dónde se aplica.
 */
export function substituteMondayText(holidays: Holiday[], holiday: Holiday): string | null {
  const monday = holidays.find(
    (item) => item.type === "day_off" && item.observanceDate === holiday.date,
  );
  if (!monday) return null;
  const day = formatLong(new Date(`${monday.date}T00:00:00`));
  const names = TERRITORIES.filter((item) => monday.territories?.includes(item.slug)).map((item) => item.name);
  if (names.length === TERRITORIES.length) {
    return `Como cae en domingo, el descanso pasa al lunes, ${day}, en toda España.`;
  }
  if (names.length > 0) {
    const list = new Intl.ListFormat("es", { type: "conjunction" }).format(names);
    return `Como cae en domingo, el descanso pasa al lunes, ${day}, en ${list}.`;
  }
  return `Como cae en domingo, el descanso puede pasar al lunes, ${day}, según la comunidad autónoma. Consulta el calendario de tu comunidad.`;
}
