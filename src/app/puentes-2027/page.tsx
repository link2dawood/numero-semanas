import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import FaqBlock from "@/components/FaqBlock";
import JsonLd from "@/components/JsonLd";
import RelatedLinks from "@/components/RelatedLinks";
import { SITE_URL } from "@/lib/site";
import { faqPageJsonLd } from "@/lib/structured-data";
import { calculatePuentes, countPuentesByType, getTotalBridgeDays, getTotalVacationDays } from "@/lib/puentes";
import { capitalize, formatLong, weekdayName } from "@/lib/weeks";

const YEAR = 2027;
const puentes = calculatePuentes(YEAR);
const counts = countPuentesByType(puentes);
const bridgeDays = getTotalBridgeDays(puentes);
const vacationDays = getTotalVacationDays(puentes);

export const metadata: Metadata = {
  title: `Puentes ${YEAR} en Espana — Festivos y dias libres | NumeroSemanas`,
  description: `Calendario de puentes ${YEAR} en Espana. Descubre que festivos caen en martes o jueves para maximizar tus dias de vacaciones.`,
  alternates: { canonical: `/puentes-${YEAR}` },
  openGraph: {
    type: "website",
    locale: "es_ES",
    url: `${SITE_URL}/puentes-${YEAR}`,
    title: `Puentes ${YEAR} en Espana`,
    description: `${counts.puentes} puentes y ${counts.acueductos} acueductos en ${YEAR}. Planifica tus vacaciones.`,
    siteName: "NumeroSemanas",
  },
};

const faqs = [
  {
    question: "¿Que es un puente en Espana?",
    answer:
      "Un <strong>puente</strong> es cuando un festivo cae en martes o jueves, permitiendo tomarte un solo dia libre (lunes o viernes) para conseguir un fin de semana de 4 dias. Es una tradicion muy espanola de maximizar los dias de descanso.",
  },
  {
    question: "¿Que es un acueducto?",
    answer:
      "Un <strong>acueducto</strong> es cuando un festivo cae en miercoles. Para hacer puente, necesitas tomarte 2 dias libres (lunes-martes o jueves-viernes), consiguiendo 5 dias de descanso.",
  },
  {
    question: `¿Cuantos puentes hay en ${YEAR}?`,
    answer: `En ${YEAR} hay <strong>${counts.puentes} puentes</strong> (festivos en martes o jueves) y <strong>${counts.acueductos} acueductos</strong> (festivos en miercoles). Tomando solo ${bridgeDays} dias de vacaciones, puedes conseguir hasta ${vacationDays} dias libres.`,
  },
  {
    question: "¿Los puentes son festivos oficiales?",
    answer:
      "No, los puentes no son festivos oficiales. El dia del puente (el lunes o viernes entre el festivo y el fin de semana) es un dia laborable normal. Debes solicitarlo como dia de vacaciones o permiso.",
  },
];

const relatedLinks = [
  { label: `Festivos ${YEAR}`, href: `/festivos/${YEAR}` },
  { label: `Calendario ${YEAR}`, href: `/calendario/${YEAR}` },
  { label: "Planificador de vacaciones", href: "/planificador-vacaciones" },
  { label: `Semanas ${YEAR}`, href: `/semanas/${YEAR}` },
];

const structuredData = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  name: `Puentes ${YEAR} en Espana`,
  description: `Calendario de puentes y acueductos de ${YEAR} en Espana.`,
  url: `${SITE_URL}/puentes-${YEAR}`,
  isPartOf: {
    "@type": "WebSite",
    name: "NumeroSemanas",
    url: SITE_URL,
  },
};

export default function PuentesPage() {
  return (
    <>
      <main className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8">
        <Breadcrumbs
          items={[
            { label: "Inicio", href: "/" },
            { label: `Festivos ${YEAR}`, href: `/festivos/${YEAR}` },
            { label: `Puentes ${YEAR}` },
          ]}
        />

        <header className="mb-8 mt-6">
          <span className="inline-block rounded-full bg-olive-100 px-3 py-1 text-sm font-medium text-olive-800">
            Planificacion
          </span>
          <h1 className="mt-4 font-heading text-4xl font-bold tracking-tight text-forest-dark sm:text-5xl">
            Puentes {YEAR} en Espana
          </h1>
          <p className="mt-3 text-lg text-muted">
            Festivos que caen en martes o jueves, ideales para hacer puente.
            Maximiza tus dias de vacaciones.
          </p>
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
            <p className="text-sm text-muted">Dias a pedir</p>
          </div>
          <div className="rounded-xl border border-green-200 bg-green-50 p-4 text-center">
            <p className="text-3xl font-bold text-forest-dark">{vacationDays}</p>
            <p className="text-sm text-muted">Dias libres</p>
          </div>
        </div>

        {/* Puentes List */}
        <div className="space-y-4">
          <h2 className="text-2xl font-bold text-forest-dark">
            Calendario de puentes
          </h2>

          {puentes.length === 0 ? (
            <p className="rounded-xl border border-border bg-cream/50 p-6 text-muted">
              No hay puentes disponibles en {YEAR}. Los festivos caen en fin de semana o en dias que no permiten hacer puente.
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
                      <p className="text-xs text-muted">dias libres</p>
                    </div>
                  </div>
                  <p className="mt-3 text-sm text-muted">{puente.description}</p>
                  <p className="mt-2 text-sm">
                    <strong>Dia a pedir libre:</strong> {puente.bridgeDay}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Tips */}
        <div className="mt-10 rounded-2xl border border-border bg-cream/50 p-6">
          <h3 className="mb-3 text-lg font-semibold text-forest-dark">
            Consejos para maximizar tus vacaciones
          </h3>
          <ul className="space-y-2 text-muted">
            <li className="flex items-start gap-2">
              <span className="mt-1 text-olive">•</span>
              <span>
                Pide los dias de puente con antelacion, especialmente los de <strong>Semana Santa</strong> y <strong>diciembre</strong>.
              </span>
            </li>
            <li className="flex items-start gap-2">
              <span className="mt-1 text-olive">•</span>
              <span>
                Combina puentes consecutivos para <strong>vacaciones mas largas</strong> con menos dias de trabajo.
              </span>
            </li>
            <li className="flex items-start gap-2">
              <span className="mt-1 text-olive">•</span>
              <span>
                Revisa tambien los <strong>festivos autonomicos</strong> de tu comunidad para mas oportunidades.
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
