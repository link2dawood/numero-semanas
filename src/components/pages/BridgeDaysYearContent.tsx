import type { Metadata } from "next";
import Breadcrumbs from "@/components/Breadcrumbs";
import FaqBlock from "@/components/FaqBlock";
import JsonLd from "@/components/JsonLd";
import RelatedLinks from "@/components/RelatedLinks";
import YearTable from "@/components/YearTable";
import { PLANNING_YEARS, SITE_URL, calendarYearHref, weeksYearHref } from "@/lib/site";
import { hasVerifiedData } from "@/lib/holidays";
import { faqPageJsonLd } from "@/lib/structured-data";
import { calculatePuentes, countPuentesByType, getTotalBridgeDays, getTotalVacationDays } from "@/lib/puentes";
import { capitalize, formatLong, weekdayName } from "@/lib/weeks";

export function bridgeDaysMetadata(year: number): Metadata {
  const puentes = calculatePuentes(year);
  const counts = countPuentesByType(puentes);
  return {
    title: `Puentes ${year} en España: festivos y días libres | NumeroSemanas`,
    description: `Calendario de puentes ${year} en España. Descubre qué festivos caen en martes o jueves para maximizar tus días de vacaciones.`,
    alternates: { canonical: `/puentes-${year}` },
    openGraph: {
      type: "website",
      locale: "es_ES",
      url: `${SITE_URL}/puentes-${year}`,
      title: `Puentes ${year} en España`,
      description: `${counts.puentes} puentes y ${counts.acueductos} acueductos en ${year}. Planifica tus vacaciones.`,
      siteName: "NumeroSemanas",
    },
  };
}

export default function BridgeDaysYearContent({ year }: { year: number }) {
  const puentes = calculatePuentes(year);
  const counts = countPuentesByType(puentes);
  const bridgeDays = getTotalBridgeDays(puentes);
  const vacationDays = getTotalVacationDays(puentes);
  const faqs = [
    {
      question: "¿Qué es un puente en España?",
      answer:
        "Un <strong>puente</strong> es cuando un festivo cae en martes o jueves, permitiendo tomarte un solo día libre (lunes o viernes) para conseguir un fin de semana de 4 días. Es una tradición muy española de maximizar los días de descanso.",
    },
    {
      question: "¿Qué es un acueducto?",
      answer:
        "Un <strong>acueducto</strong> es cuando un festivo cae en miércoles. Para hacer puente, necesitas tomarte 2 días libres (lunes-martes o jueves-viernes), consiguiendo 5 días de descanso.",
    },
    {
      question: `¿Cuántos puentes hay en ${year}?`,
      answer: `En ${year} hay <strong>${counts.puentes} puentes</strong> (festivos en martes o jueves) y <strong>${counts.acueductos} acueductos</strong> (festivos en miércoles). Tomando solo ${bridgeDays} días de vacaciones, puedes conseguir hasta ${vacationDays} días libres.`,
    },
    {
      question: "¿Los puentes son festivos oficiales?",
      answer:
        "No, los puentes no son festivos oficiales. El día del puente (el lunes o viernes entre el festivo y el fin de semana) es un día laborable normal. Debes solicitarlo como día de vacaciones o permiso.",
    },
  ];

  const relatedLinks = [
    { label: `Festivos ${year}`, href: `/festivos/${year}` },
    { label: `Calendario ${year}`, href: calendarYearHref(year) },
    { label: "Planificador de vacaciones", href: "/planificador-vacaciones" },
    { label: `Semanas ${year}`, href: weeksYearHref(year) },
  ];

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: `Puentes ${year} en España`,
    description: `Calendario de puentes y acueductos de ${year} en España.`,
    url: `${SITE_URL}/puentes-${year}`,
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
            { label: `Festivos ${year}`, href: `/festivos/${year}` },
            { label: `Puentes ${year}` },
          ]}
        />

        <header className="mb-8 mt-6">
          <span className="inline-block rounded-full bg-olive-100 px-3 py-1 text-sm font-medium text-olive-800">
            Planificación
          </span>
          <h1 className="mt-4 font-heading text-4xl font-bold tracking-tight text-forest-dark sm:text-5xl">
            Puentes {year} en España
          </h1>
          <p className="mt-3 text-lg text-muted">
            Festivos que caen en martes o jueves, ideales para hacer puente.
            Maximiza tus días de vacaciones.
          </p>
          {!hasVerifiedData(year) && (
            <p className="mt-2 text-sm text-muted">
              Fechas calculadas. El BOE publica el calendario laboral de {year} en otoño de {year - 1}.
            </p>
          )}
        </header>

        {/* Summary Stats */}
        <div className="mb-8 grid gap-4 sm:grid-cols-4">
          <div className="rounded-xl border border-olive-200 bg-olive-50 p-4 text-center">
            <p className="text-3xl font-bold text-forest-dark">{counts.puentes}</p>
            <p className="text-sm text-muted">Puentes</p>
          </div>
          <div className="rounded-xl border border-sage-200 bg-sage-50 p-4 text-center">
            <p className="text-3xl font-bold text-forest-dark">{counts.acueductos}</p>
            <p className="text-sm text-muted">Acueductos</p>
          </div>
          <div className="rounded-xl border border-amber-200 bg-amber-50 p-4 text-center">
            <p className="text-3xl font-bold text-forest-dark">{bridgeDays}</p>
            <p className="text-sm text-muted">Días a pedir</p>
          </div>
          <div className="rounded-xl border border-green-200 bg-green-50 p-4 text-center">
            <p className="text-3xl font-bold text-forest-dark">{vacationDays}</p>
            <p className="text-sm text-muted">Días libres</p>
          </div>
        </div>

        {/* Puentes List */}
        <div className="space-y-4">
          <h2 className="text-2xl font-bold text-forest-dark">
            Calendario de puentes
          </h2>

          {puentes.length === 0 ? (
            <p className="rounded-xl border border-border bg-cream/50 p-6 text-muted">
              No hay puentes disponibles en {year}. Los festivos caen en fin de semana o en días que no permiten hacer puente.
            </p>
          ) : (
            <div className="space-y-4">
              {puentes.map((puente, index) => (
                <div
                  key={index}
                  className={`rounded-xl border p-6 ${
                    puente.type === "puente"
                      ? "border-olive-200 bg-olive-50/50"
                      : "border-amber-200 bg-amber-50/50"
                  }`}
                >
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div>
                      <span
                        className={`inline-block rounded-full px-2 py-0.5 text-xs font-medium ${
                          puente.type === "puente"
                            ? "bg-olive-200 text-olive-800"
                            : "bg-amber-200 text-amber-800"
                        }`}
                      >
                        {puente.type === "puente" ? "Puente" : "Acueducto"}
                      </span>
                      <h3 className="mt-2 text-lg font-semibold text-forest-dark">
                        {puente.holiday}
                      </h3>
                      <p className="text-sm text-muted">
                        {formatLong(puente.holidayDate)} ({capitalize(weekdayName(puente.holidayDate))})
                      </p>
                    </div>
                    <div className="rounded-lg bg-white px-4 py-2 text-center shadow-sm">
                      <p className="text-2xl font-bold text-forest-dark">{puente.totalDays}</p>
                      <p className="text-xs text-muted">días libres</p>
                    </div>
                  </div>
                  <p className="mt-3 text-sm text-muted">{puente.description}</p>
                  <p className="mt-2 text-sm">
                    <strong>Día a pedir libre:</strong> {puente.bridgeDay}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>

        <YearTable
          title="Puentes de otros años"
          columns={["Año", "Puentes", "Acueductos"]}
          rows={PLANNING_YEARS.map((item) => {
            const { puentes: bridges, acueductos } = countPuentesByType(calculatePuentes(item));
            return { year: item, href: `/puentes-${item}`, cells: [String(bridges), String(acueductos)] };
          })}
          currentYear={year}
        />

        {/* Tips */}
        <div className="mt-10 rounded-2xl border border-border bg-cream/50 p-6">
          <h3 className="mb-3 text-lg font-semibold text-forest-dark">
            Consejos para maximizar tus vacaciones
          </h3>
          <ul className="space-y-2 text-muted">
            <li className="flex items-start gap-2">
              <span className="mt-1 text-olive">•</span>
              <span>
                Pide los días de puente con antelación, especialmente los de <strong>Semana Santa</strong> y <strong>diciembre</strong>.
              </span>
            </li>
            <li className="flex items-start gap-2">
              <span className="mt-1 text-olive">•</span>
              <span>
                Combina puentes consecutivos para <strong>vacaciones más largas</strong> con menos días de trabajo.
              </span>
            </li>
            <li className="flex items-start gap-2">
              <span className="mt-1 text-olive">•</span>
              <span>
                Revisa también los <strong>festivos autonómicos</strong> de tu comunidad para más oportunidades.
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
