import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Breadcrumbs from "@/components/Breadcrumbs";
import FaqBlock from "@/components/FaqBlock";
import RelatedLinks from "@/components/RelatedLinks";
import { holidayPageHref } from "@/lib/holiday-slugs";
import { nationalHolidaysForYear } from "@/lib/holidays";
import { FIRST_PLANNING_YEAR, SITE_URL, calendarYearHref, weeksYearHref } from "@/lib/site";
import { getWeekFacts, calculateWorkingDays } from "@/lib/week-facts";
import { getWeekUniqueContent } from "@/lib/week-unique-content";
import {
  addDays,
  capitalize,
  dateToIso,
  formatLong,
  isoWeeksForYear,
  weekdayName,
  weeksInYear,
} from "@/lib/weeks";

// --- Types ---
type WeekYearPageProps = { params: Promise<{ n: string; year: string }> };

type DayInfo = {
  date: Date;
  iso: string;
  dayName: string;
  dayNumber: number;
  holiday: string | null;
  isToday: boolean;
};

type WeekData = {
  week: number;
  year: number;
  monday: Date;
  sunday: Date;
  days: DayInfo[];
  holidays: { name: string; date: string; href: string | null; regionalOnly: boolean }[];
  parity: "par" | "impar";
  totalWeeksInYear: number;
};

// --- Constants ---
const MIN_YEAR = 2020; // Minimum year the page can render (for direct URL access)
const MAX_YEAR = 2035; // Maximum year the page can render
const NOINDEX_BEFORE_YEAR = 2025; // Historical pages get noindex to reduce index bloat
// Static generation range - aligned with sitemap.xml to avoid crawl waste
const STATIC_FIRST_YEAR = 2025;
const STATIC_LAST_YEAR = 2035;
const MONTHS_ES = [
  "enero", "febrero", "marzo", "abril", "mayo", "junio",
  "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre",
];

// --- Static Generation ---
// Only pre-render indexable years (aligned with sitemap.xml)
// Historical years still work via dynamic rendering but aren't pre-built
export function generateStaticParams() {
  const params: { n: string; year: string }[] = [];
  for (let year = STATIC_FIRST_YEAR; year <= STATIC_LAST_YEAR; year++) {
    const weeks = weeksInYear(year);
    for (let week = 1; week <= weeks; week++) {
      params.push({ n: String(week), year: String(year) });
    }
  }
  return params;
}

export const revalidate = 3600; // ISR: regenerate hourly

// --- Helpers ---
function getWeekData(week: number, year: number): WeekData | null {
  const totalWeeks = weeksInYear(year);
  if (week < 1 || week > totalWeeks) return null;

  // Find the Monday of the requested week
  const allWeeks = isoWeeksForYear(year);
  const monday = allWeeks[week - 1];
  if (!monday) return null;

  const sunday = addDays(monday, 6);

  // Get holidays that fall within this week
  const yearHolidays = [
    ...nationalHolidaysForYear(year - 1),
    ...nationalHolidaysForYear(year),
    ...nationalHolidaysForYear(year + 1),
  ].filter((h) => h.type === "day_off");

  const mondayIso = dateToIso(monday);
  const sundayIso = dateToIso(sunday);
  const weekHolidays = yearHolidays.filter(
    (h) => h.date >= mondayIso && h.date <= sundayIso
  );

  // Build day-by-day info
  const today = new Date();
  const todayIso = dateToIso(today);
  const days: DayInfo[] = [];

  for (let i = 0; i < 7; i++) {
    const date = addDays(monday, i);
    const iso = dateToIso(date);
    const holiday = weekHolidays.find((h) => h.date === iso);
    days.push({
      date,
      iso,
      dayName: capitalize(weekdayName(date)),
      dayNumber: date.getDate(),
      holiday: holiday?.name ?? null,
      isToday: iso === todayIso,
    });
  }

  return {
    week,
    year,
    monday,
    sunday,
    days,
    holidays: weekHolidays.map((h) => ({ name: h.name, date: h.date, href: holidayPageHref(h), regionalOnly: Boolean(h.observanceDate) })),
    parity: week % 2 === 0 ? "par" : "impar",
    totalWeeksInYear: totalWeeks,
  };
}

function formatDateRange(monday: Date, sunday: Date): string {
  const mDay = monday.getDate();
  const mMonth = MONTHS_ES[monday.getMonth()];
  const sDay = sunday.getDate();
  const sMonth = MONTHS_ES[sunday.getMonth()];
  const sYear = sunday.getFullYear();

  if (monday.getMonth() === sunday.getMonth()) {
    return `${mDay} al ${sDay} de ${mMonth} de ${sYear}`;
  }
  if (monday.getFullYear() === sunday.getFullYear()) {
    return `${mDay} de ${mMonth} al ${sDay} de ${sMonth} de ${sYear}`;
  }
  return `${mDay} de ${mMonth} de ${monday.getFullYear()} al ${sDay} de ${sMonth} de ${sYear}`;
}

function getWeekStatus(monday: Date, sunday: Date): "past" | "current" | "future" {
  const today = new Date();
  const todayIso = dateToIso(today);
  const mondayIso = dateToIso(monday);
  const sundayIso = dateToIso(sunday);

  if (todayIso >= mondayIso && todayIso <= sundayIso) return "current";
  if (todayIso > sundayIso) return "past";
  return "future";
}

function getStatusText(status: "past" | "current" | "future"): string {
  switch (status) {
    case "current":
      return "Semana actual";
    case "past":
      return "Semana pasada";
    case "future":
      return "Semana futura";
  }
}

// --- Metadata ---
export async function generateMetadata({
  params,
}: WeekYearPageProps): Promise<Metadata> {
  const { n, year: yearStr } = await params;
  const week = Number(n);
  const year = Number(yearStr);

  if (
    !Number.isInteger(week) ||
    !Number.isInteger(year) ||
    year < MIN_YEAR ||
    year > MAX_YEAR
  ) {
    return {
      title: "Semana no encontrada | NumeroSemanas",
      description: "La semana solicitada no existe.",
    };
  }

  const data = getWeekData(week, year);
  if (!data) {
    return {
      title: "Semana no encontrada | NumeroSemanas",
      description: "La semana solicitada no existe.",
    };
  }

  const dateRange = formatDateRange(data.monday, data.sunday);
  const canonical = `/semana/${week}/${year}`;
  const weekFactsForMeta = getWeekFacts(week);

  // noindex historical pages to reduce index bloat
  const shouldIndex = year >= NOINDEX_BEFORE_YEAR;

  // Get unique content for richer metadata
  const uniqueContentForMeta = getWeekUniqueContent(week);

  // Build a richer description with unique content
  const descriptionParts = [
    `La semana ${week} de ${year} abarca del ${dateRange}.`,
    `Es semana ${data.parity}.`,
    uniqueContentForMeta.timeOfYear.split(".")[0] + ".",
  ];
  if (weekFactsForMeta.events.length > 0) {
    descriptionParts.push(weekFactsForMeta.events[0] + ".");
  }
  const richDescription = descriptionParts.join(" ").slice(0, 160);

  return {
    title: `Semana ${week} de ${year}: ${dateRange} | NumeroSemanas`,
    description: richDescription,
    alternates: { canonical },
    robots: shouldIndex ? { index: true, follow: true } : { index: false, follow: true },
    openGraph: {
      type: "article",
      locale: "es_ES",
      url: `${SITE_URL}${canonical}`,
      title: `Semana ${week} de ${year}`,
      description: `Del ${dateRange}. Semana ${data.parity} según ISO 8601.`,
      siteName: "NumeroSemanas",
      images: [{ url: `${SITE_URL}/api/og?week=${week}&year=${year}`, width: 1200, height: 630 }],
    },
    twitter: {
      card: "summary_large_image",
      images: [`${SITE_URL}/api/og?week=${week}&year=${year}`],
    },
  };
}

// --- Page Component ---
export default async function WeekYearPage({ params }: WeekYearPageProps) {
  const { n, year: yearStr } = await params;
  const week = Number(n);
  const year = Number(yearStr);

  if (
    !Number.isInteger(week) ||
    !Number.isInteger(year) ||
    year < MIN_YEAR ||
    year > MAX_YEAR
  ) {
    notFound();
  }

  const data = getWeekData(week, year);
  if (!data) notFound();

  const status = getWeekStatus(data.monday, data.sunday);
  const dateRange = formatDateRange(data.monday, data.sunday);

  // Get unique facts for this week
  const weekFactsData = getWeekFacts(week);
  // The Monday after a Sunday holiday is a day off only where the community
  // moves it, so it never reduces the national working days.
  const nationalHolidays = data.holidays.filter((h) => !h.regionalOnly);
  const movedHolidays = data.holidays.filter((h) => h.regionalOnly);
  const movedNote = movedHolidays
    .map((h) => ` El ${formatLong(new Date(h.date + "T00:00:00"))} es festivo solo en las comunidades que trasladan la fiesta del domingo.`)
    .join("");
  const workingDaysInfo = calculateWorkingDays(nationalHolidays);
  const uniqueContent = getWeekUniqueContent(week);

  // Navigation: previous and next week
  const prevWeek = week > 1 ? week - 1 : weeksInYear(year - 1);
  const prevYear = week > 1 ? year : year - 1;
  const nextWeek = week < data.totalWeeksInYear ? week + 1 : 1;
  const nextYear = week < data.totalWeeksInYear ? year : year + 1;

  // FAQs specific to this week - enhanced with more questions
  const faqs = [
    {
      question: `¿Qué fechas tiene la semana ${week} de ${year}?`,
      answer: `La semana ${week} de ${year} va del <strong>${formatLong(data.monday)}</strong> (lunes) al <strong>${formatLong(data.sunday)}</strong> (domingo).`,
    },
    {
      question: `¿La semana ${week} es par o impar?`,
      answer: `La semana ${week} es <strong>${data.parity}</strong>. Esto es útil para turnos de trabajo, custodia compartida y recogida de basuras.`,
    },
    {
      question: `¿Cuántos días laborables tiene la semana ${week} de ${year}?`,
      answer: `La semana ${week} de ${year} tiene <strong>${workingDaysInfo.total} días laborables</strong>. ${workingDaysInfo.details}.${movedNote}`,
    },
    {
      question: `¿Hay festivos en la semana ${week} de ${year}?`,
      answer:
        nationalHolidays.length > 0
          ? `Sí, hay ${nationalHolidays.length} festivo${nationalHolidays.length > 1 ? "s" : ""} nacional${nationalHolidays.length > 1 ? "es" : ""}: ${nationalHolidays.map((h) => h.name).join(", ")}.${movedNote}`
          : `No hay festivos en toda España en la semana ${week} de ${year}.${movedNote} Consulta los festivos autonómicos y locales de tu zona.`,
    },
    {
      question: `¿Qué época del año es la semana ${week}?`,
      answer: `La semana ${week} corresponde a <strong>${weekFactsData.season.toLowerCase()}</strong>. ${weekFactsData.nature ?? ""}`,
    },
    {
      question: `¿Cuántas semanas tiene el año ${year}?`,
      answer: `El año ${year} tiene <strong>${data.totalWeeksInYear} semanas</strong> según la norma ISO 8601.`,
    },
  ];

  // FAQPage structured data for better SEO
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": faqs.map((faq) => ({
      "@type": "Question",
      "name": faq.question,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": faq.answer.replace(/<[^>]*>/g, ""), // Strip HTML for schema
      },
    })),
  };

  // Note: BreadcrumbList JSON-LD is emitted by the Breadcrumbs component.
  // No additional WebPage or FAQPage JSON-LD needed; the SEO audit expects
  // exactly one BreadcrumbList on non-homepage pages.

  // Enhanced related links for better internal linking
  const planningYear = Math.max(FIRST_PLANNING_YEAR, year);
  const relatedLinks = [
    { label: `Calendario ${year}`, href: calendarYearHref(year) },
    { label: `Todas las semanas de ${year}`, href: weeksYearHref(year) },
    { label: `Festivos ${year}`, href: `/festivos/${year}` },
    { label: "Semanas pares e impares", href: "/semanas-pares-e-impares" },
    { label: "Calculadora de días", href: "/calculadora-dias-entre-fechas" },
    { label: `Días laborables ${planningYear}`, href: `/dias-laborables-${planningYear}` },
    // Semanas de verano: cuando se planifican las vacaciones principales.
    ...(week >= 27 && week <= 35
      ? [{ label: `Planificar vacaciones en la semana ${week}`, href: "/planificador-vacaciones" }]
      : []),
  ];

  return (
    <>
      {/* FAQPage structured data for SEO */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <main className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8">
        {/* Breadcrumbs */}
        <Breadcrumbs
          items={[
            { label: "Inicio", href: "/" },
            { label: `Semanas ${year}`, href: `/semanas/${year}` },
            { label: `Semana ${week}` },
          ]}
        />

        {/* Hero Section */}
        <header className="mb-8 mt-6">
          <span className="inline-flex items-center gap-2 rounded-full bg-olive/10 px-3 py-1 text-sm font-medium text-olive-dark">
            <span
              className={`h-2 w-2 rounded-full ${
                status === "current"
                  ? "animate-pulse bg-emerald-500"
                  : status === "past"
                    ? "bg-stone-400"
                    : "bg-amber-400"
              }`}
            />
            {getStatusText(status)}
          </span>
          <h1 className="mt-4 font-heading text-4xl font-bold tracking-tight text-forest-dark sm:text-5xl">
            Semana {week} de {year}
          </h1>
          <p className="mt-3 text-lg text-muted">
            Del <strong>{dateRange}</strong>
          </p>
          <p className="mt-1 text-sm text-muted">
            Semana <strong>{data.parity}</strong> · Año ISO {year} ·{" "}
            {data.totalWeeksInYear} semanas en el año
          </p>
        </header>

        {/* 7-Day Calendar */}
        <section className="mb-10">
          <h2 className="mb-4 text-xl font-semibold text-forest-dark">
            Calendario de la semana
          </h2>
          <div className="grid grid-cols-7 gap-1 sm:gap-2">
            {data.days.map((day) => (
              <div
                key={day.iso}
                className={`relative rounded-xl border p-3 text-center transition sm:p-4 ${
                  day.isToday
                    ? "border-emerald-500 bg-emerald-50 ring-2 ring-emerald-500/20"
                    : day.holiday
                      ? "border-amber-300 bg-amber-50"
                      : "border-border bg-card"
                }`}
              >
                <p className="text-xs font-medium uppercase tracking-wide text-muted sm:text-sm">
                  {day.dayName.slice(0, 3)}
                </p>
                <p className="mt-1 text-2xl font-bold text-forest-dark sm:text-3xl">
                  {day.dayNumber}
                </p>
                <p className="text-xs text-muted">
                  {MONTHS_ES[day.date.getMonth()].slice(0, 3)}
                </p>
                {day.holiday && (
                  <span
                    className="absolute -top-1 right-1 text-xs"
                    title={day.holiday}
                  >
                    🎉
                  </span>
                )}
                {day.isToday && (
                  <span className="mt-1 block text-xs font-semibold text-emerald-600">
                    Hoy
                  </span>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* Holidays */}
        {data.holidays.length > 0 && (
          <section className="mb-10">
            <h2 className="mb-4 text-xl font-semibold text-forest-dark">
              {movedHolidays.length > 0 ? "Festivos de esta semana" : "Festivos nacionales esta semana"}
            </h2>
            <ul className="space-y-2">
              {data.holidays.map((holiday) => (
                <li
                  key={holiday.date}
                  className="flex items-center gap-3 rounded-lg border border-amber-200 bg-amber-50 px-4 py-3"
                >
                  <span className="text-xl">🎉</span>
                  <div>
                    <p className="font-medium text-forest-dark">
                      {holiday.href ? (
                        <Link href={holiday.href} className="underline underline-offset-2 hover:text-olive-dark">
                          {holiday.name}
                        </Link>
                      ) : (
                        holiday.name
                      )}
                    </p>
                    <p className="text-sm text-muted">
                      {formatLong(new Date(holiday.date + "T00:00:00"))}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </section>
        )}

        {/* Working Days Info */}
        <section className="mb-10">
          <h2 className="mb-4 text-xl font-semibold text-forest-dark">
            Días laborables
          </h2>
          <div className="rounded-xl border border-border bg-card p-5">
            <div className="flex items-center gap-4">
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-olive/10">
                <span className="text-2xl font-bold text-olive-dark">{workingDaysInfo.total}</span>
              </div>
              <div>
                <p className="font-medium text-forest-dark">
                  {workingDaysInfo.total === 5 ? "Semana laboral completa" : `${workingDaysInfo.total} días laborables`}
                </p>
                <p className="text-sm text-muted">{workingDaysInfo.details}</p>
              </div>
            </div>
          </div>
        </section>

        {/* What's Happening This Week - Unique content for SEO */}
        {(weekFactsData.events.length > 0 || weekFactsData.activities || weekFactsData.observances) && (
          <section className="mb-10">
            <h2 className="mb-4 text-xl font-semibold text-forest-dark">
              Qué ocurre en la semana {week}
            </h2>
            <div className="space-y-4">
              {/* Season and Nature */}
              <div className="rounded-xl border border-sage/30 bg-sage/5 p-5">
                <div className="flex items-start gap-3">
                  <span className="text-2xl">🌿</span>
                  <div>
                    <p className="font-medium text-forest-dark">{weekFactsData.season}</p>
                    {weekFactsData.nature && (
                      <p className="mt-1 text-sm text-muted">{weekFactsData.nature}</p>
                    )}
                  </div>
                </div>
              </div>

              {/* Events */}
              {weekFactsData.events.length > 0 && (
                <div className="rounded-xl border border-border bg-card p-5">
                  <h3 className="mb-3 font-medium text-forest-dark">Eventos destacados</h3>
                  <ul className="space-y-2">
                    {weekFactsData.events.map((event, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-sm text-muted">
                        <span className="mt-1 text-olive">•</span>
                        <span>{event}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Activities */}
              {weekFactsData.activities && (
                <div className="rounded-xl border border-border bg-card p-5">
                  <div className="flex items-start gap-3">
                    <span className="text-xl">📅</span>
                    <div>
                      <p className="font-medium text-forest-dark">Actividades típicas</p>
                      <p className="mt-1 text-sm text-muted">{weekFactsData.activities}</p>
                    </div>
                  </div>
                </div>
              )}

              {/* International Observances */}
              {weekFactsData.observances && weekFactsData.observances.length > 0 && (
                <div className="rounded-xl border border-blue-200 bg-blue-50 p-5">
                  <h3 className="mb-2 font-medium text-forest-dark">Días internacionales</h3>
                  <div className="flex flex-wrap gap-2">
                    {weekFactsData.observances.map((obs, idx) => (
                      <span
                        key={idx}
                        className="inline-flex items-center rounded-full bg-blue-100 px-3 py-1 text-xs font-medium text-blue-800"
                      >
                        {obs}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </section>
        )}

        {/* Detailed Time of Year Description */}
        <section className="mb-10">
          <h2 className="mb-4 text-xl font-semibold text-forest-dark">
            La semana {week} en el calendario
          </h2>
          <div className="prose prose-stone max-w-none rounded-xl border border-border bg-card p-6">
            <p className="text-muted leading-relaxed">{uniqueContent.timeOfYear}</p>

            {/* Spanish Proverb */}
            {uniqueContent.proverb && (
              <blockquote className="mt-4 border-l-4 border-olive/50 bg-cream/50 p-4 italic">
                <p className="text-forest-dark">&ldquo;{uniqueContent.proverb.text}&rdquo;</p>
                <footer className="mt-2 text-sm text-muted not-italic">
                  — {uniqueContent.proverb.meaning}
                </footer>
              </blockquote>
            )}
          </div>
        </section>

        {/* Historical Events */}
        {uniqueContent.historicalEvents.length > 0 && (
          <section className="mb-10">
            <h2 className="mb-4 text-xl font-semibold text-forest-dark">
              Efemérides de la semana {week}
            </h2>
            <div className="rounded-xl border border-border bg-card p-5">
              <p className="mb-4 text-sm text-muted">
                Eventos históricos que ocurrieron durante esta semana del año:
              </p>
              <ul className="space-y-3">
                {uniqueContent.historicalEvents.map((event, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <span className="inline-flex h-8 min-w-[4rem] items-center justify-center rounded-full bg-olive/10 px-2 text-xs font-bold text-olive-dark">
                      {event.year}
                    </span>
                    <span className="text-sm text-muted">{event.event}</span>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        )}

        {/* Fun Facts */}
        {uniqueContent.funFacts.length > 0 && (
          <section className="mb-10">
            <h2 className="mb-4 text-xl font-semibold text-forest-dark">
              Curiosidades de la semana {week}
            </h2>
            <div className="grid gap-3 sm:grid-cols-2">
              {uniqueContent.funFacts.map((fact, idx) => (
                <div
                  key={idx}
                  className="flex items-start gap-3 rounded-xl border border-border bg-card p-4"
                >
                  <span className="text-lg">💡</span>
                  <p className="text-sm text-muted">{fact}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Weather, Daylight and Zodiac */}
        <section className="mb-10">
          <h2 className="mb-4 text-xl font-semibold text-forest-dark">
            Condiciones de la semana {week}
          </h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {/* Weather */}
            <div className="rounded-xl border border-border bg-card p-5">
              <div className="flex items-center gap-2 mb-3">
                <span className="text-xl">🌤️</span>
                <h3 className="font-medium text-forest-dark">Clima típico</h3>
              </div>
              <p className="text-sm text-muted">{uniqueContent.weather}</p>
            </div>

            {/* Daylight */}
            <div className="rounded-xl border border-border bg-card p-5">
              <div className="flex items-center gap-2 mb-3">
                <span className="text-xl">☀️</span>
                <h3 className="font-medium text-forest-dark">Horas de luz</h3>
              </div>
              <p className="text-2xl font-bold text-olive-dark">{uniqueContent.daylightHours}</p>
              <p className="text-xs text-muted mt-1">Aproximado para Madrid</p>
            </div>

            {/* Zodiac */}
            <div className="rounded-xl border border-border bg-card p-5">
              <div className="flex items-center gap-2 mb-3">
                <span className="text-xl">✨</span>
                <h3 className="font-medium text-forest-dark">Signos del zodiaco</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {uniqueContent.zodiac.map((sign, idx) => (
                  <span
                    key={idx}
                    className="inline-flex items-center gap-1 rounded-full bg-purple-50 px-3 py-1 text-sm text-purple-800"
                  >
                    <span>{sign.symbol}</span>
                    <span>{sign.name}</span>
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Recommendations */}
        {uniqueContent.recommendations.length > 0 && (
          <section className="mb-10">
            <h2 className="mb-4 text-xl font-semibold text-forest-dark">
              Qué hacer en la semana {week}
            </h2>
            <div className="rounded-xl border border-olive/20 bg-olive/5 p-5">
              <ul className="grid gap-2 sm:grid-cols-2">
                {uniqueContent.recommendations.map((rec, idx) => (
                  <li key={idx} className="flex items-center gap-2 text-sm text-muted">
                    <span className="text-olive">✓</span>
                    <span>{rec}</span>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        )}

        {/* Week Navigation */}
        <section className="mb-10">
          <h2 className="mb-4 text-xl font-semibold text-forest-dark">
            Navegar semanas
          </h2>
          <div className="flex flex-wrap gap-3">
            <Link
              href={`/semana/${prevWeek}/${prevYear}`}
              className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-2 text-sm font-medium text-forest-dark transition hover:bg-cream"
            >
              ← Semana {prevWeek} de {prevYear}
            </Link>
            <Link
              href={`/semana/${nextWeek}/${nextYear}`}
              className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-2 text-sm font-medium text-forest-dark transition hover:bg-cream"
            >
              Semana {nextWeek} de {nextYear} →
            </Link>
          </div>

          {/* Same week in other years for better internal linking */}
          <div className="mt-6">
            <h3 className="mb-3 text-sm font-medium text-muted">
              Semana {week} en otros años
            </h3>
            <div className="flex flex-wrap gap-2">
              {[year - 2, year - 1, year + 1, year + 2]
                .filter((y) => y >= MIN_YEAR && y <= MAX_YEAR && y !== year)
                .map((y) => (
                  <Link
                    key={y}
                    href={`/semana/${week}/${y}`}
                    className="rounded-lg border border-border bg-card px-3 py-1.5 text-sm text-muted transition hover:bg-cream hover:text-forest-dark"
                  >
                    {y}
                  </Link>
                ))}
            </div>
          </div>
        </section>

        {/* About This Week */}
        <section className="mb-10 rounded-2xl border border-border bg-cream/50 p-6">
          <h2 className="mb-3 text-xl font-semibold text-forest-dark">
            Sobre la semana {week} de {year}
          </h2>
          <div className="prose prose-stone max-w-none text-muted">
            <p>
              Según la norma internacional <strong>ISO 8601</strong>, la semana{" "}
              {week} de {year} comienza el lunes {formatLong(data.monday)} y
              termina el domingo {formatLong(data.sunday)}.
            </p>
            <p>
              Es una semana <strong>{data.parity}</strong>, lo que resulta útil
              para planificar turnos de trabajo, custodias compartidas, recogida
              de basuras alternada y otras actividades que se organizan por
              paridad.
            </p>
            {week === 1 && (
              <p>
                La semana 1 es siempre la que contiene el primer jueves de
                enero, o equivalentemente, la que incluye el 4 de enero.
              </p>
            )}
            {week === data.totalWeeksInYear && (
              <p>
                Esta es la última semana del año ISO {year}. El año tiene{" "}
                {data.totalWeeksInYear} semanas en total.
              </p>
            )}
          </div>
        </section>

        {/* Related Links */}
        <RelatedLinks links={relatedLinks} />

        {/* FAQs */}
        <div className="mt-10">
          <FaqBlock faqs={faqs} />
        </div>
      </main>
    </>
  );
}
