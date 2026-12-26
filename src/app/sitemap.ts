import { MOON_YEARS } from "@/lib/fases-lunares";
import type { MetadataRoute } from "next";
import { indexableFooterPageSlugs } from "@/lib/footer-pages";
import { TERRITORIES } from "@/lib/holidays";
import { consolidatedRedirects } from "@/lib/redirects";
import {
  LAST_HOLIDAY_YEAR,
  LAST_LISTED_YEAR,
  LAST_REGIONAL_HOLIDAY_YEAR,
  PLANNING_YEARS,
  SITE_URL,
} from "@/lib/site";
import { sunCities } from "@/lib/sun";
import { weeksInYear } from "@/lib/weeks";

// Only canonical, indexable URLs belong here. Excluded on purpose:
// - "semanas/2026", "calendario/2027": 308 redirects to their canonical pages.
// - consolidated URLs that 301 to a primary page (see consolidatedRedirects).
// - API, PDF, ICS endpoints (blocked in robots.txt).
// - Regional holiday calendars after LAST_REGIONAL_HOLIDAY_YEAR: not decided yet.

const REDIRECTED = new Set(consolidatedRedirects.map(({ source }) => source));

type SitemapEntry = {
  url: string;
  lastModified?: Date;
  changeFrequency?: "always" | "hourly" | "daily" | "weekly" | "monthly" | "yearly" | "never";
  priority?: number;
};

// Content update milestone (used for lastModified on pages without year-specific data)
const CONTENT_UPDATED = new Date("2026-11-25");
// Yearly holiday, bridge, clock change and working day pages through 2035
const YEAR_PAGES_UPDATED = new Date("2026-12-26");

// Current year for calculating ranges
const CURRENT_YEAR = new Date().getFullYear();
// Week pages before this year have noindex, so exclude from sitemap
const NOINDEX_BEFORE_YEAR = 2025;
// Include years from NOINDEX_BEFORE_YEAR to the end of the published horizon
const FIRST_YEAR = NOINDEX_BEFORE_YEAR;
const LAST_YEAR = LAST_LISTED_YEAR;

// Holiday data availability (published ~October of previous year)
// Align with the page's NOINDEX_BEFORE_YEAR to avoid sitemap/noindex conflicts
const FIRST_HOLIDAY_YEAR = NOINDEX_BEFORE_YEAR;

function holidayDataDate(year: number): Date {
  // Holiday data is typically published in October of the previous year.
  // Years the BOE has not published yet use the date these pages were prepared.
  const published = new Date(`${year - 1}-10-15`);
  return published > CONTENT_UPDATED ? YEAR_PAGES_UPDATED : published;
}

function weekDataDate(year: number): Date {
  // ISO week calendar is immutable; use Jan 1 of that year or when data was added
  const dataDate = new Date(`${year}-01-01`);
  // For future years, use the date data was prepared, not a future date
  return dataDate > CONTENT_UPDATED ? CONTENT_UPDATED : dataDate;
}

export default function sitemap(): MetadataRoute.Sitemap {
  const entries: SitemapEntry[] = [];

  // ─────────────────────────────────────────────────────────────────────────
  // Homepage - high priority, updates weekly (shows current week)
  // ─────────────────────────────────────────────────────────────────────────
  entries.push({
    url: SITE_URL,
    lastModified: CONTENT_UPDATED,
    changeFrequency: "weekly",
    priority: 1.0,
  });

  // ─────────────────────────────────────────────────────────────────────────
  // Week/Year pages: /semana/{week}/{year}
  // Only include years within reasonable range (2020 to current+2)
  // ─────────────────────────────────────────────────────────────────────────
  for (let year = FIRST_YEAR; year <= LAST_YEAR; year++) {
    const weeks = weeksInYear(year);
    const lastMod = weekDataDate(year);
    for (let week = 1; week <= weeks; week++) {
      entries.push({
        url: `${SITE_URL}/semana/${week}/${year}`,
        lastModified: lastMod,
        changeFrequency: "yearly",
        priority: year === CURRENT_YEAR ? 0.8 : 0.6,
      });
    }
  }

  // ─────────────────────────────────────────────────────────────────────────
  // Week-only pages: /semana/{week}
  // These are year selectors. Include weeks 1-52 always; week 53 is valid
  // (shows which years have it).
  // ─────────────────────────────────────────────────────────────────────────
  for (let week = 1; week <= 53; week++) {
    entries.push({
      url: `${SITE_URL}/semana/${week}`,
      lastModified: CONTENT_UPDATED,
      changeFrequency: "yearly",
      priority: 0.5,
    });
  }

  // ─────────────────────────────────────────────────────────────────────────
  // Year overview pages: /semanas/{year} and /calendario/{year}
  // Excludes redirecting aliases (2026→semanas-2026, 2027→calendario-2027)
  // ─────────────────────────────────────────────────────────────────────────
  for (let year = FIRST_YEAR; year <= LAST_YEAR; year++) {
    const lastMod = weekDataDate(year);
    if (year !== 2026) {
      entries.push({
        url: `${SITE_URL}/semanas/${year}`,
        lastModified: lastMod,
        changeFrequency: "yearly",
        priority: year === CURRENT_YEAR ? 0.9 : 0.7,
      });
    }
    if (year !== 2027) {
      entries.push({
        url: `${SITE_URL}/calendario/${year}`,
        lastModified: lastMod,
        changeFrequency: "yearly",
        priority: year === CURRENT_YEAR ? 0.9 : 0.7,
      });
    }
  }

  // ─────────────────────────────────────────────────────────────────────────
  // Holiday pages: /festivos/{year}, /festivos/{year}/{holiday}, /festivos/{territory}/{year}
  // National dates run to LAST_HOLIDAY_YEAR, regional calendars stop earlier
  // ─────────────────────────────────────────────────────────────────────────
  const holidaySlugs = [
    "ano-nuevo",
    "reyes",
    "viernes-santo",
    "fiesta-del-trabajo",
    "asuncion",
    "fiesta-nacional",
    "todos-los-santos",
    "constitucion",
    "inmaculada",
    "navidad",
  ];

  for (let year = FIRST_HOLIDAY_YEAR; year <= LAST_HOLIDAY_YEAR; year++) {
    const lastMod = holidayDataDate(year);
    const isCurrentYear = year === CURRENT_YEAR;

    // Year overview
    entries.push({
      url: `${SITE_URL}/festivos/${year}`,
      lastModified: lastMod,
      changeFrequency: "yearly",
      priority: isCurrentYear ? 0.9 : 0.7,
    });

    // Individual holiday pages
    for (const slug of holidaySlugs) {
      entries.push({
        url: `${SITE_URL}/festivos/${year}/${slug}`,
        lastModified: lastMod,
        changeFrequency: "yearly",
        priority: isCurrentYear ? 0.7 : 0.5,
      });
    }

    // Territory pages
    if (year > LAST_REGIONAL_HOLIDAY_YEAR) continue;
    for (const territory of TERRITORIES) {
      entries.push({
        url: `${SITE_URL}/festivos/${territory.slug}/${year}`,
        lastModified: lastMod,
        changeFrequency: "yearly",
        priority: isCurrentYear ? 0.8 : 0.6,
      });
    }
  }

  // ─────────────────────────────────────────────────────────────────────────
  // Static feature pages (calculators, tools, yearly specials)
  // ─────────────────────────────────────────────────────────────────────────
  const staticPages = [
    // Current year specials
    "semanas-2026",
    "lista-semanas-2027",
    "calendario-2027",
    ...MOON_YEARS.map((year) => `fases-lunares-${year}`),
    // Tools (widget is embed-only, its landing page is widget-numero-semana in footer pages)
    "calculadora-dias-entre-fechas",
    "calculadora-sumar-dias",
    "calculadora-horas-trabajo",
    "planificador-vacaciones",
    "planificador-proyectos",
    // Countdowns
    "dias-hasta-ano-nuevo",
    "dias-hasta-verano",
    "dias-hasta-navidad",
    // Reference
    "cuantas-semanas-tiene-un-mes",
    // Footer/resource pages
    ...indexableFooterPageSlugs.filter((slug) => !REDIRECTED.has(`/${slug}`)),
  ];

  for (const page of staticPages) {
    entries.push({
      url: `${SITE_URL}/${page}`,
      lastModified: CONTENT_UPDATED,
      changeFrequency: "monthly",
      priority: 0.6,
    });
  }

  // ─────────────────────────────────────────────────────────────────────────
  // Bridge day, clock change and working day pages, one per year
  // ─────────────────────────────────────────────────────────────────────────
  for (const year of PLANNING_YEARS) {
    for (const family of ["puentes", "cambio-horario", "dias-laborables"]) {
      entries.push({
        url: `${SITE_URL}/${family}-${year}`,
        lastModified: YEAR_PAGES_UPDATED,
        changeFrequency: "yearly",
        priority: 0.6,
      });
    }
  }

  // ─────────────────────────────────────────────────────────────────────────
  // Sun/sunrise pages: /amanecer-atardecer/{city}
  // ─────────────────────────────────────────────────────────────────────────
  for (const city of sunCities) {
    entries.push({
      url: `${SITE_URL}/amanecer-atardecer/${city.slug}`,
      lastModified: CONTENT_UPDATED,
      changeFrequency: "daily",
      priority: 0.5,
    });
  }

  // ─────────────────────────────────────────────────────────────────────────
  // Deduplicate by URL (keep first occurrence)
  // ─────────────────────────────────────────────────────────────────────────
  const seen = new Set<string>();
  return entries.filter((entry) => {
    if (seen.has(entry.url)) return false;
    seen.add(entry.url);
    return true;
  });
}
