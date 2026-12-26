import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import FaqBlock from "@/components/FaqBlock";
import JsonLd from "@/components/JsonLd";
import RelatedLinks from "@/components/RelatedLinks";
import {
  LAST_MOON_YEAR,
  MONTH_NAMES,
  easterText,
  formatDay,
  formatLongDay,
  holidayText,
  moonFaqs,
  moonOverview,
  moonPath,
  phasesInMadrid,
  type LocalPhase,
} from "@/lib/fases-lunares";
import { SITE_URL } from "@/lib/site";
import { faqPageJsonLd } from "@/lib/structured-data";

// Años que las páginas de semana y de calendario pueden mostrar.
const LAST_LINKABLE_YEAR = 2035;
// Último año con datos de festivos en /festivos/{año}.
const LAST_HOLIDAY_YEAR = 2028;

export function moonMetadata(year: number): Metadata {
  const phases = phasesInMadrid(year);
  const full = phases.filter((item) => item.phase === "Luna llena");
  const title = `Fases lunares ${year}: calendario lunar | NumeroSemanas`;
  const description = `Calendario lunar ${year} en hora de España: ${full.length} lunas llenas, lunas nuevas y cuartos con fecha y hora. Primera luna llena el ${formatDay(full[0].date)}.`;
  return {
    title,
    description,
    alternates: { canonical: moonPath(year) },
    openGraph: {
      type: "website",
      locale: "es_ES",
      url: `${SITE_URL}${moonPath(year)}`,
      title,
      description,
      siteName: "NumeroSemanas",
    },
  };
}

function WeekCell({ item }: { item: LocalPhase }) {
  const label = `Semana ${item.week}`;
  return item.weekYear <= LAST_LINKABLE_YEAR ? (
    <Link href={`/semana/${item.week}/${item.weekYear}`}>{label}</Link>
  ) : (
    <span>{label}</span>
  );
}

function PhaseTable({ title, items }: { title: string; items: LocalPhase[] }) {
  return (
    <section className="mt-10">
      <h2 className="mb-4 text-2xl font-bold text-forest-dark">{title}</h2>
      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-sm">
          <thead>
            <tr className="border-b border-border bg-cream/50 text-left">
              <th scope="col" className="px-4 py-3">Fecha</th>
              <th scope="col" className="px-4 py-3">Hora</th>
              <th scope="col" className="px-4 py-3">Semana ISO</th>
            </tr>
          </thead>
          <tbody>
            {items.map((item) => (
              <tr key={item.instant.getTime()} className="border-b border-border">
                <th scope="row" className="px-4 py-3 text-left font-medium">{formatLongDay(item.date)}</th>
                <td className="px-4 py-3">{item.time}</td>
                <td className="px-4 py-3"><WeekCell item={item} /></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

export default function MoonYearContent({ year }: { year: number }) {
  const phases = phasesInMadrid(year);
  const full = phases.filter((item) => item.phase === "Luna llena");
  const fresh = phases.filter((item) => item.phase === "Luna nueva");
  const faqs = moonFaqs(year);

  const related = [
    ...(year <= LAST_LINKABLE_YEAR ? [{ label: `Calendario ${year}`, href: `/calendario/${year}` }] : []),
    ...(year <= LAST_HOLIDAY_YEAR ? [{ label: `Festivos ${year}`, href: `/festivos/${year}` }] : []),
    ...(year < LAST_MOON_YEAR ? [{ label: `Fases lunares ${year + 1}`, href: moonPath(year + 1) }] : []),
    { label: "Amanecer y atardecer", href: "/amanecer-atardecer" },
  ];

  const pageData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${SITE_URL}${moonPath(year)}#webpage`,
        url: `${SITE_URL}${moonPath(year)}`,
        name: `Fases lunares ${year}`,
        inLanguage: "es-ES",
        isPartOf: { "@type": "WebSite", name: "NumeroSemanas", url: SITE_URL },
      },
      {
        "@type": "ItemList",
        name: `Lunas llenas de ${year}`,
        itemListElement: full.map((item, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name: `Luna llena, ${formatDay(item.date)} de ${year} a las ${item.time} (hora peninsular)`,
        })),
      },
    ],
  };

  return (
    <>
      <main className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8">
        <Breadcrumbs items={[{ label: "Inicio", href: "/" }, { label: `Fases lunares ${year}` }]} />

        <header className="mb-8 mt-6">
          <h1 className="font-heading text-4xl font-bold tracking-tight text-forest-dark sm:text-5xl">
            Fases lunares {year}
          </h1>
          <p className="mt-3 text-lg text-muted">
            En {year} hay <strong>{full.length} lunas llenas</strong> y {fresh.length} lunas nuevas. La primera luna
            llena es el {formatLongDay(full[0].date)} a las {full[0].time}. Todas las horas son de la España peninsular.
          </p>
        </header>

        <PhaseTable title={`Lunas llenas de ${year}`} items={full} />
        <PhaseTable title={`Lunas nuevas de ${year}`} items={fresh} />

        <section className="mt-10">
          <h2 className="mb-4 text-2xl font-bold text-forest-dark">Fases lunares mes a mes</h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {MONTH_NAMES.map((name, month) => (
              <div key={name} className="rounded-xl border border-border bg-white p-4">
                <h3 className="mb-3 font-semibold text-forest-dark">{name}</h3>
                <ul className="space-y-2 text-sm">
                  {phases
                    .filter((item) => item.date.getMonth() === month)
                    .map((item) => (
                      <li key={item.instant.getTime()}>
                        {item.date.getDate()}: {item.phase}, {item.time}
                      </li>
                    ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-10">
          <h2 className="mb-3 text-2xl font-bold text-forest-dark">Luna llena y Semana Santa {year}</h2>
          <p>{easterText(year)}</p>
          <h2 className="mb-3 mt-8 text-2xl font-bold text-forest-dark">Lunas en días festivos {year}</h2>
          <p>{holidayText(year)}</p>
        </section>

        <section className="mt-10">
          <h2 className="mb-4 text-2xl font-bold text-forest-dark">Lunas llenas por año</h2>
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-sm">
              <thead>
                <tr className="border-b border-border bg-cream/50 text-left">
                  <th scope="col" className="px-4 py-3">Año</th>
                  <th scope="col" className="px-4 py-3">Lunas llenas</th>
                  <th scope="col" className="px-4 py-3">Primera luna llena</th>
                  <th scope="col" className="px-4 py-3">Luna azul</th>
                </tr>
              </thead>
              <tbody>
                {moonOverview().map((row) => (
                  <tr key={row.year} className="border-b border-border">
                    <th scope="row" className="px-4 py-3 text-left font-medium">
                      {row.year === year ? row.year : <Link href={moonPath(row.year)}>Fases lunares {row.year}</Link>}
                    </th>
                    <td className="px-4 py-3">{row.count}</td>
                    <td className="px-4 py-3">{formatDay(row.first.date)}, {row.first.time}</td>
                    <td className="px-4 py-3">{row.blue.length ? row.blue.map((item) => formatDay(item.date)).join(", ") : "No"}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <div className="mt-10">
          <RelatedLinks links={related} />
        </div>
        <div className="mt-10">
          <FaqBlock faqs={faqs} />
        </div>
      </main>

      <JsonLd data={pageData} />
      <JsonLd data={faqPageJsonLd(faqs)} />
    </>
  );
}
