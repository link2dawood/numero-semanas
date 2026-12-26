import type { Metadata } from "next";
import Breadcrumbs from "@/components/Breadcrumbs";
import FaqBlock from "@/components/FaqBlock";
import JsonLd from "@/components/JsonLd";
import RelatedLinks from "@/components/RelatedLinks";
import YearTable from "@/components/YearTable";
import { PLANNING_YEARS, SITE_URL, calendarYearHref } from "@/lib/site";
import { hasVerifiedData } from "@/lib/holidays";
import { faqPageJsonLd } from "@/lib/structured-data";
import { calculateWorkingDays, getQuarterlyWorkingDays } from "@/lib/dias-laborables";

export function workingDaysMetadata(year: number): Metadata {
  const data = calculateWorkingDays(year);
  return {
    title: `Días laborables ${year} en España: calendario laboral | NumeroSemanas`,
    description: `¿Cuántos días laborables tiene ${year}? ${data.totals.workingDays} días de trabajo, ${data.totals.workingHours} horas laborables. Desglose por mes y trimestre.`,
    alternates: { canonical: `/dias-laborables-${year}` },
    openGraph: {
      type: "website",
      locale: "es_ES",
      url: `${SITE_URL}/dias-laborables-${year}`,
      title: `Días laborables ${year} en España`,
      description: `${data.totals.workingDays} días laborables y ${data.totals.workingHours} horas de trabajo en ${year}.`,
      siteName: "NumeroSemanas",
    },
  };
}

export default function WorkingDaysYearContent({ year }: { year: number }) {
  const data = calculateWorkingDays(year);
  const quarters = getQuarterlyWorkingDays(data);
  const faqs = [
    {
      question: `¿Cuántos días laborables tiene ${year}?`,
      answer: `El año ${year} tiene <strong>${data.totals.workingDays} días laborables</strong> (excluyendo fines de semana y festivos nacionales). Esto equivale a <strong>${data.totals.workingHours} horas</strong> de trabajo con jornada de 8 horas.`,
    },
    {
      question: `¿Cuántos festivos hay en ${year}?`,
      answer: `En ${year} hay <strong>${data.totals.holidays} festivos nacionales</strong> que caen en día laborable. Los festivos que caen en fin de semana no se cuentan como días libres adicionales.`,
    },
    {
      question: "¿Estos datos incluyen festivos autonómicos?",
      answer:
        "No. Solo se restan los <strong>festivos comunes a toda España</strong>. Los festivos autonómicos, los dos locales de cada municipio y los lunes que sustituyen a un domingo reducen los días laborables según dónde trabajes.",
    },
    {
      question: "¿Cómo se calculan los días laborables?",
      answer:
        "Días laborables = Días totales - Fines de semana (sábados y domingos) - Festivos nacionales en día laborable. No se incluyen vacaciones personales ni festivos locales.",
    },
  ];

  const relatedLinks = [
    { label: `Festivos ${year}`, href: `/festivos/${year}` },
    { label: `Puentes ${year}`, href: `/puentes-${year}` },
    { label: "Calculadora de horas", href: "/calculadora-horas-trabajo" },
    { label: `Calendario ${year}`, href: calendarYearHref(year) },
  ];

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: `Días laborables ${year} en España`,
    description: `Calendario de días laborables de ${year} en España.`,
    url: `${SITE_URL}/dias-laborables-${year}`,
    isPartOf: {
      "@type": "WebSite",
      name: "NumeroSemanas",
      url: SITE_URL,
    },
  };

  return (
    <>
      <main className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8">
        <Breadcrumbs
          items={[
            { label: "Inicio", href: "/" },
            { label: `Calendario ${year}`, href: calendarYearHref(year) },
            { label: `Días laborables ${year}` },
          ]}
        />

        <header className="mb-8 mt-6">
          <span className="inline-block rounded-full bg-forest-100 px-3 py-1 text-sm font-medium text-forest-800">
            Calendario laboral
          </span>
          <h1 className="mt-4 font-heading text-4xl font-bold tracking-tight text-forest-dark sm:text-5xl">
            Días laborables {year}
          </h1>
          <p className="mt-3 text-lg text-muted">
            Cálculo de días y horas de trabajo en {year}, excluyendo fines de semana y festivos nacionales.
          </p>
          {!hasVerifiedData(year) && (
            <p className="mt-2 text-sm text-muted">
              Fechas calculadas. El BOE publica el calendario laboral de {year} en otoño de {year - 1}.
            </p>
          )}
        </header>

        {/* Summary Stats */}
        <div className="mb-8 grid gap-4 sm:grid-cols-4">
          <div className="rounded-xl border border-forest-200 bg-forest-50 p-4 text-center">
            <p className="text-3xl font-bold text-forest-dark">{data.totals.workingDays}</p>
            <p className="text-sm text-muted">Días laborables</p>
          </div>
          <div className="rounded-xl border border-olive-200 bg-olive-50 p-4 text-center">
            <p className="text-3xl font-bold text-forest-dark">{data.totals.workingHours.toLocaleString("es-ES")}</p>
            <p className="text-sm text-muted">Horas de trabajo</p>
          </div>
          <div className="rounded-xl border border-sage-200 bg-sage-50 p-4 text-center">
            <p className="text-3xl font-bold text-forest-dark">{data.totals.weekends}</p>
            <p className="text-sm text-muted">Días de fin de semana</p>
          </div>
          <div className="rounded-xl border border-amber-200 bg-amber-50 p-4 text-center">
            <p className="text-3xl font-bold text-forest-dark">{data.totals.holidays}</p>
            <p className="text-sm text-muted">Festivos (en laborable)</p>
          </div>
        </div>

        {/* Quarterly Summary */}
        <div className="mb-8">
          <h2 className="mb-4 text-xl font-bold text-forest-dark">Por trimestre</h2>
          <div className="grid gap-4 sm:grid-cols-4">
            {quarters.map((q) => (
              <div key={q.quarter} className="rounded-xl border border-border bg-white p-4">
                <p className="text-sm text-muted">Q{q.quarter}</p>
                <p className="text-2xl font-bold text-forest-dark">{q.workingDays}</p>
                <p className="text-xs text-muted">{q.workingHours} horas</p>
              </div>
            ))}
          </div>
        </div>

        {/* Monthly Breakdown Table */}
        <div className="mb-8">
          <h2 className="mb-4 text-xl font-bold text-forest-dark">Desglose por mes</h2>
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-sm">
              <thead>
                <tr className="border-b border-border bg-cream/50">
                  <th className="px-4 py-3 text-left font-semibold text-forest-dark">Mes</th>
                  <th className="px-4 py-3 text-right font-semibold text-forest-dark">Total</th>
                  <th className="px-4 py-3 text-right font-semibold text-forest-dark">Fines sem.</th>
                  <th className="px-4 py-3 text-right font-semibold text-forest-dark">Festivos</th>
                  <th className="px-4 py-3 text-right font-semibold text-forest-dark">Laborables</th>
                  <th className="px-4 py-3 text-right font-semibold text-forest-dark">Horas</th>
                </tr>
              </thead>
              <tbody>
                {data.months.map((month, index) => (
                  <tr
                    key={month.month}
                    className={`border-b border-border ${index % 2 === 0 ? "bg-white" : "bg-cream/30"}`}
                  >
                    <td className="px-4 py-3 font-medium text-forest-dark">{month.monthName}</td>
                    <td className="px-4 py-3 text-right text-muted">{month.totalDays}</td>
                    <td className="px-4 py-3 text-right text-muted">{month.weekends}</td>
                    <td className="px-4 py-3 text-right text-muted">{month.holidays}</td>
                    <td className="px-4 py-3 text-right font-semibold text-forest-dark">{month.workingDays}</td>
                    <td className="px-4 py-3 text-right text-olive-700">{month.workingHours}</td>
                  </tr>
                ))}
              </tbody>
              <tfoot>
                <tr className="bg-forest-50 font-semibold">
                  <td className="px-4 py-3 text-forest-dark">Total {year}</td>
                  <td className="px-4 py-3 text-right text-forest-dark">{data.totals.totalDays}</td>
                  <td className="px-4 py-3 text-right text-forest-dark">{data.totals.weekends}</td>
                  <td className="px-4 py-3 text-right text-forest-dark">{data.totals.holidays}</td>
                  <td className="px-4 py-3 text-right text-forest-dark">{data.totals.workingDays}</td>
                  <td className="px-4 py-3 text-right text-olive-700">{data.totals.workingHours.toLocaleString("es-ES")}</td>
                </tr>
              </tfoot>
            </table>
          </div>
        </div>

        <YearTable
          title="Días laborables de otros años"
          columns={["Año", "Días laborables", "Festivos en laborable"]}
          rows={PLANNING_YEARS.map((item) => {
            const { totals } = calculateWorkingDays(item);
            return {
              year: item,
              href: `/dias-laborables-${item}`,
              cells: [String(totals.workingDays), String(totals.holidays)],
            };
          })}
          currentYear={year}
        />

        {/* Notes */}
        <div className="rounded-2xl border border-border bg-cream/50 p-6">
          <h3 className="mb-3 text-lg font-semibold text-forest-dark">
            Notas importantes
          </h3>
          <ul className="space-y-2 text-sm text-muted">
            <li className="flex items-start gap-2">
              <span className="mt-1 text-olive">•</span>
              <span>
                Estos cálculos asumen una <strong>jornada de 8 horas</strong> y una <strong>semana de 5 días</strong> (lunes a viernes).
              </span>
            </li>
            <li className="flex items-start gap-2">
              <span className="mt-1 text-olive">•</span>
              <span>
                Solo se restan los <strong>festivos nacionales</strong>. Los festivos autonómicos y locales varían según tu ubicación.
              </span>
            </li>
            <li className="flex items-start gap-2">
              <span className="mt-1 text-olive">•</span>
              <span>
                No se incluyen <strong>vacaciones personales</strong> ni días de asuntos propios.
              </span>
            </li>
            <li className="flex items-start gap-2">
              <span className="mt-1 text-olive">•</span>
              <span>
                Para un cálculo más preciso, considera los festivos de tu <strong>comunidad autónoma</strong>.
              </span>
            </li>
          </ul>
        </div>

        <div className="mt-10">
          <RelatedLinks links={relatedLinks} />
        </div>

        <div className="mt-10">
          <FaqBlock faqs={faqs} />
        </div>
      </main>

      <JsonLd data={structuredData} />
      <JsonLd data={faqPageJsonLd(faqs)} />
    </>
  );
}
