import type { Metadata } from "next";
import Breadcrumbs from "@/components/Breadcrumbs";
import FaqBlock from "@/components/FaqBlock";
import JsonLd from "@/components/JsonLd";
import RelatedLinks from "@/components/RelatedLinks";
import { SITE_URL } from "@/lib/site";
import { faqPageJsonLd } from "@/lib/structured-data";
import { getMoonPhasesForYear, formatMoonDate, type MoonPhase } from "@/lib/fases-lunares";
import { isoWeek } from "@/lib/weeks";

const YEAR = 2027;
const phases = getMoonPhasesForYear(YEAR);
const fullMoons = phases.filter(p => p.phase === "full");
const newMoons = phases.filter(p => p.phase === "new");

export const metadata: Metadata = {
  title: `Fases lunares ${YEAR} — Calendario lunar | NumeroSemanas`,
  description: `Calendario de fases lunares ${YEAR}: luna llena, luna nueva, cuartos creciente y menguante. ${fullMoons.length} lunas llenas y ${newMoons.length} lunas nuevas.`,
  alternates: { canonical: `/fases-lunares-${YEAR}` },
  openGraph: {
    type: "website",
    locale: "es_ES",
    url: `${SITE_URL}/fases-lunares-${YEAR}`,
    title: `Fases lunares ${YEAR}`,
    description: `Calendario lunar completo de ${YEAR} con todas las fases de la luna.`,
    siteName: "NumeroSemanas",
  },
};

const faqs = [
  {
    question: `¿Cuantas lunas llenas hay en ${YEAR}?`,
    answer: `En ${YEAR} hay <strong>${fullMoons.length} lunas llenas</strong>. El ciclo lunar dura aproximadamente 29,5 dias, por lo que normalmente hay 12 o 13 lunas llenas al ano.`,
  },
  {
    question: "¿Que son las fases lunares?",
    answer:
      "Las fases lunares son los cambios en la apariencia de la Luna vistos desde la Tierra. Las 4 fases principales son: <strong>luna nueva</strong> (no visible), <strong>cuarto creciente</strong> (mitad derecha iluminada), <strong>luna llena</strong> (completamente iluminada) y <strong>cuarto menguante</strong> (mitad izquierda iluminada).",
  },
  {
    question: "¿Cuanto dura un ciclo lunar completo?",
    answer:
      "Un ciclo lunar completo (mes sinodico) dura aproximadamente <strong>29,53 dias</strong>. Es el tiempo que tarda la Luna en completar todas sus fases, de luna nueva a luna nueva.",
  },
  {
    question: "¿Que es una superluna?",
    answer:
      "Una <strong>superluna</strong> ocurre cuando la luna llena coincide con el perigeo (punto mas cercano a la Tierra en su orbita). La Luna puede parecer hasta un 14% mas grande y un 30% mas brillante.",
  },
];

const relatedLinks = [
  { label: "Amanecer y atardecer", href: "/amanecer-atardecer" },
  { label: `Cambio de hora ${YEAR}`, href: `/cambio-horario-${YEAR}` },
  { label: `Calendario ${YEAR}`, href: `/calendario/${YEAR}` },
  { label: "Dias hasta verano", href: "/dias-hasta-verano" },
];

const structuredData = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  name: `Fases lunares ${YEAR}`,
  description: `Calendario de fases lunares de ${YEAR}.`,
  url: `${SITE_URL}/fases-lunares-${YEAR}`,
  isPartOf: {
    "@type": "WebSite",
    name: "NumeroSemanas",
    url: SITE_URL,
  },
};

const MONTH_NAMES = [
  "Enero", "Febrero", "Marzo", "Abril", "Mayo", "Junio",
  "Julio", "Agosto", "Septiembre", "Octubre", "Noviembre", "Diciembre"
];

function groupPhasesByMonth(phases: MoonPhase[]): Map<number, MoonPhase[]> {
  const grouped = new Map<number, MoonPhase[]>();
  for (let i = 0; i < 12; i++) {
    grouped.set(i, []);
  }
  for (const phase of phases) {
    const month = phase.date.getMonth();
    grouped.get(month)?.push(phase);
  }
  return grouped;
}

export default function FasesLunaresPage() {
  const phasesByMonth = groupPhasesByMonth(phases);

  return (
    <>
      <main className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8">
        <Breadcrumbs
          items={[
            { label: "Inicio", href: "/" },
            { label: `Calendario ${YEAR}`, href: `/calendario/${YEAR}` },
            { label: `Fases lunares ${YEAR}` },
          ]}
        />

        <header className="mb-8 mt-6">
          <span className="inline-block rounded-full bg-indigo-100 px-3 py-1 text-sm font-medium text-indigo-800">
            Calendario lunar
          </span>
          <h1 className="mt-4 font-heading text-4xl font-bold tracking-tight text-forest-dark sm:text-5xl">
            Fases lunares {YEAR}
          </h1>
          <p className="mt-3 text-lg text-muted">
            Calendario completo de las fases de la luna: luna nueva, cuartos y luna llena.
          </p>
        </header>

        {/* Legend */}
        <div className="mb-8 flex flex-wrap gap-4">
          <div className="flex items-center gap-2 rounded-lg bg-gray-100 px-3 py-2">
            <span className="text-2xl">🌑</span>
            <span className="text-sm">Luna nueva</span>
          </div>
          <div className="flex items-center gap-2 rounded-lg bg-gray-100 px-3 py-2">
            <span className="text-2xl">🌓</span>
            <span className="text-sm">Cuarto creciente</span>
          </div>
          <div className="flex items-center gap-2 rounded-lg bg-gray-100 px-3 py-2">
            <span className="text-2xl">🌕</span>
            <span className="text-sm">Luna llena</span>
          </div>
          <div className="flex items-center gap-2 rounded-lg bg-gray-100 px-3 py-2">
            <span className="text-2xl">🌗</span>
            <span className="text-sm">Cuarto menguante</span>
          </div>
        </div>

        {/* Summary Stats */}
        <div className="mb-8 grid gap-4 sm:grid-cols-4">
          <div className="rounded-xl border border-gray-200 bg-gradient-to-br from-gray-50 to-gray-100 p-4 text-center">
            <p className="text-3xl">🌑</p>
            <p className="text-2xl font-bold text-forest-dark">{newMoons.length}</p>
            <p className="text-sm text-muted">Lunas nuevas</p>
          </div>
          <div className="rounded-xl border border-indigo-200 bg-gradient-to-br from-indigo-50 to-purple-50 p-4 text-center">
            <p className="text-3xl">🌓</p>
            <p className="text-2xl font-bold text-forest-dark">{phases.filter(p => p.phase === "first_quarter").length}</p>
            <p className="text-sm text-muted">Cuartos crecientes</p>
          </div>
          <div className="rounded-xl border border-yellow-200 bg-gradient-to-br from-yellow-50 to-amber-50 p-4 text-center">
            <p className="text-3xl">🌕</p>
            <p className="text-2xl font-bold text-forest-dark">{fullMoons.length}</p>
            <p className="text-sm text-muted">Lunas llenas</p>
          </div>
          <div className="rounded-xl border border-blue-200 bg-gradient-to-br from-blue-50 to-indigo-50 p-4 text-center">
            <p className="text-3xl">🌗</p>
            <p className="text-2xl font-bold text-forest-dark">{phases.filter(p => p.phase === "last_quarter").length}</p>
            <p className="text-sm text-muted">Cuartos menguantes</p>
          </div>
        </div>

        {/* Monthly Calendar */}
        <div className="space-y-6">
          <h2 className="text-2xl font-bold text-forest-dark">Calendario por mes</h2>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {Array.from(phasesByMonth.entries()).map(([month, monthPhases]) => (
              <div key={month} className="rounded-xl border border-border bg-white p-4">
                <h3 className="mb-3 font-semibold text-forest-dark">{MONTH_NAMES[month]}</h3>
                {monthPhases.length === 0 ? (
                  <p className="text-sm text-muted">Sin fases principales</p>
                ) : (
                  <ul className="space-y-2">
                    {monthPhases.map((phase, idx) => {
                      const week = isoWeek(phase.date);
                      return (
                        <li key={idx} className="flex items-center gap-2 text-sm">
                          <span className="text-xl">{phase.emoji}</span>
                          <div>
                            <p className="font-medium text-forest-dark">
                              {phase.date.getDate()} - {phase.phaseName}
                            </p>
                            <p className="text-xs text-muted">Semana {week.week}</p>
                          </div>
                        </li>
                      );
                    })}
                  </ul>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Full Moons List */}
        <div className="mt-10">
          <h2 className="mb-4 text-2xl font-bold text-forest-dark">Lunas llenas de {YEAR}</h2>
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-sm">
              <thead>
                <tr className="border-b border-border bg-cream/50">
                  <th className="px-4 py-3 text-left font-semibold text-forest-dark">#</th>
                  <th className="px-4 py-3 text-left font-semibold text-forest-dark">Fecha</th>
                  <th className="px-4 py-3 text-left font-semibold text-forest-dark">Semana ISO</th>
                </tr>
              </thead>
              <tbody>
                {fullMoons.map((moon, index) => {
                  const week = isoWeek(moon.date);
                  return (
                    <tr
                      key={index}
                      className={`border-b border-border ${index % 2 === 0 ? "bg-white" : "bg-cream/30"}`}
                    >
                      <td className="px-4 py-3 text-muted">{index + 1}</td>
                      <td className="px-4 py-3 font-medium text-forest-dark">
                        🌕 {formatMoonDate(moon.date)}
                      </td>
                      <td className="px-4 py-3 text-muted">Semana {week.week}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        {/* Info Box */}
        <div className="mt-10 rounded-2xl border border-border bg-cream/50 p-6">
          <h3 className="mb-3 text-lg font-semibold text-forest-dark">
            Sobre el calendario lunar
          </h3>
          <ul className="space-y-2 text-sm text-muted">
            <li className="flex items-start gap-2">
              <span className="mt-1 text-olive">•</span>
              <span>
                Las fechas son aproximadas y pueden variar ligeramente segun la ubicacion geografica.
              </span>
            </li>
            <li className="flex items-start gap-2">
              <span className="mt-1 text-olive">•</span>
              <span>
                El ciclo lunar afecta las mareas, la agricultura tradicional y algunos ciclos biologicos.
              </span>
            </li>
            <li className="flex items-start gap-2">
              <span className="mt-1 text-olive">•</span>
              <span>
                La <strong>luna llena</strong> de marzo determina la fecha de Semana Santa (primer domingo tras la luna llena de primavera).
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
