import type { Metadata } from "next";
import Breadcrumbs from "@/components/Breadcrumbs";
import FaqBlock from "@/components/FaqBlock";
import JsonLd from "@/components/JsonLd";
import RelatedLinks from "@/components/RelatedLinks";
import { SITE_URL } from "@/lib/site";
import { faqPageJsonLd } from "@/lib/structured-data";
import { getDSTChanges, formatDSTDate } from "@/lib/cambio-horario";
import { isoWeek } from "@/lib/weeks";

const YEAR = 2027;
const dstChanges = getDSTChanges(YEAR);

export const metadata: Metadata = {
  title: `Cambio de hora ${YEAR} en Espana — Horario de verano e invierno | NumeroSemanas`,
  description: `¿Cuando es el cambio de hora en ${YEAR}? Fechas exactas del cambio al horario de verano (marzo) y de invierno (octubre) en Espana.`,
  alternates: { canonical: `/cambio-horario-${YEAR}` },
  openGraph: {
    type: "website",
    locale: "es_ES",
    url: `${SITE_URL}/cambio-horario-${YEAR}`,
    title: `Cambio de hora ${YEAR} en Espana`,
    description: `Fechas del cambio de hora al horario de verano e invierno en ${YEAR}.`,
    siteName: "NumeroSemanas",
  },
};

const faqs = [
  {
    question: `¿Cuando se cambia la hora en ${YEAR}?`,
    answer: `En ${YEAR}, el cambio al <strong>horario de verano</strong> es el ${formatDSTDate(dstChanges[0].date)} y el cambio al <strong>horario de invierno</strong> es el ${formatDSTDate(dstChanges[1].date)}.`,
  },
  {
    question: "¿Se adelanta o se atrasa el reloj en primavera?",
    answer:
      "En primavera (ultimo domingo de marzo), se <strong>adelanta</strong> el reloj 1 hora. A las 2:00 pasan a ser las 3:00. Se duerme una hora menos esa noche.",
  },
  {
    question: "¿Se adelanta o se atrasa el reloj en otono?",
    answer:
      "En otono (ultimo domingo de octubre), se <strong>atrasa</strong> el reloj 1 hora. A las 3:00 vuelven a ser las 2:00. Se duerme una hora mas esa noche.",
  },
  {
    question: "¿Por que existe el cambio de hora?",
    answer:
      "El cambio de hora se implemento para <strong>aprovechar mejor la luz solar</strong> y ahorrar energia. Aunque su eficacia es debatida, sigue vigente en la Union Europea y Espana.",
  },
  {
    question: "¿Se va a eliminar el cambio de hora?",
    answer:
      "La UE aprobo en 2019 eliminar el cambio de hora, pero la decision final depende de cada pais. Espana aun no ha decidido si mantener el horario de verano o de invierno de forma permanente.",
  },
];

const relatedLinks = [
  { label: "Amanecer y atardecer", href: "/amanecer-atardecer" },
  { label: `Calendario ${YEAR}`, href: `/calendario/${YEAR}` },
  { label: "Dias hasta verano", href: "/dias-hasta-verano" },
  { label: `Semanas ${YEAR}`, href: `/semanas/${YEAR}` },
];

const structuredData = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  name: `Cambio de hora ${YEAR} en Espana`,
  description: `Fechas del cambio de hora en ${YEAR}: horario de verano e invierno.`,
  url: `${SITE_URL}/cambio-horario-${YEAR}`,
  isPartOf: {
    "@type": "WebSite",
    name: "NumeroSemanas",
    url: SITE_URL,
  },
};

export default function CambioHorarioPage() {
  const springChange = dstChanges[0];
  const fallChange = dstChanges[1];
  const springWeek = isoWeek(springChange.date);
  const fallWeek = isoWeek(fallChange.date);

  return (
    <>
      <main className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8">
        <Breadcrumbs
          items={[
            { label: "Inicio", href: "/" },
            { label: `Calendario ${YEAR}`, href: `/calendario/${YEAR}` },
            { label: `Cambio de hora ${YEAR}` },
          ]}
        />

        <header className="mb-8 mt-6">
          <span className="inline-block rounded-full bg-blue-100 px-3 py-1 text-sm font-medium text-blue-800">
            Horarios
          </span>
          <h1 className="mt-4 font-heading text-4xl font-bold tracking-tight text-forest-dark sm:text-5xl">
            Cambio de hora {YEAR}
          </h1>
          <p className="mt-3 text-lg text-muted">
            Fechas del cambio al horario de verano e invierno en Espana.
            El reloj se cambia el ultimo domingo de marzo y octubre.
          </p>
        </header>

        {/* DST Changes Cards */}
        <div className="grid gap-6 md:grid-cols-2">
          {/* Spring Forward */}
          <div className="rounded-2xl border border-yellow-200 bg-gradient-to-br from-yellow-50 to-orange-50 p-6">
            <div className="mb-4 flex items-center gap-3">
              <span className="text-4xl">☀️</span>
              <div>
                <p className="text-sm font-medium text-yellow-800">Horario de verano</p>
                <p className="text-xs text-yellow-600">Primavera</p>
              </div>
            </div>
            <h2 className="mb-2 text-xl font-bold text-forest-dark">
              {formatDSTDate(springChange.date)}
            </h2>
            <div className="space-y-2 text-sm">
              <p className="rounded-lg bg-white/60 px-3 py-2">
                <strong>Cambio:</strong> {springChange.changeDescription}
              </p>
              <p className="rounded-lg bg-white/60 px-3 py-2">
                <strong>Hora:</strong> {springChange.timeChange}
              </p>
              <p className="rounded-lg bg-white/60 px-3 py-2">
                <strong>Zona horaria:</strong> {springChange.newOffset}
              </p>
              <p className="rounded-lg bg-white/60 px-3 py-2">
                <strong>Semana ISO:</strong> Semana {springWeek.week} de {springWeek.year}
              </p>
            </div>
            <p className="mt-4 text-sm text-yellow-800">
              💡 Esa noche dormiras 1 hora menos
            </p>
          </div>

          {/* Fall Back */}
          <div className="rounded-2xl border border-blue-200 bg-gradient-to-br from-blue-50 to-indigo-50 p-6">
            <div className="mb-4 flex items-center gap-3">
              <span className="text-4xl">🌙</span>
              <div>
                <p className="text-sm font-medium text-blue-800">Horario de invierno</p>
                <p className="text-xs text-blue-600">Otono</p>
              </div>
            </div>
            <h2 className="mb-2 text-xl font-bold text-forest-dark">
              {formatDSTDate(fallChange.date)}
            </h2>
            <div className="space-y-2 text-sm">
              <p className="rounded-lg bg-white/60 px-3 py-2">
                <strong>Cambio:</strong> {fallChange.changeDescription}
              </p>
              <p className="rounded-lg bg-white/60 px-3 py-2">
                <strong>Hora:</strong> {fallChange.timeChange}
              </p>
              <p className="rounded-lg bg-white/60 px-3 py-2">
                <strong>Zona horaria:</strong> {fallChange.newOffset}
              </p>
              <p className="rounded-lg bg-white/60 px-3 py-2">
                <strong>Semana ISO:</strong> Semana {fallWeek.week} de {fallWeek.year}
              </p>
            </div>
            <p className="mt-4 text-sm text-blue-800">
              💤 Esa noche dormiras 1 hora mas
            </p>
          </div>
        </div>

        {/* Info Box */}
        <div className="mt-8 rounded-2xl border border-border bg-cream/50 p-6">
          <h3 className="mb-3 text-lg font-semibold text-forest-dark">
            ¿Como recordar el cambio?
          </h3>
          <ul className="space-y-2 text-muted">
            <li className="flex items-start gap-2">
              <span className="mt-1 text-olive">•</span>
              <span>
                <strong>Primavera:</strong> los dias se alargan, las sillas de terraza &quot;salen&quot; → se adelanta el reloj.
              </span>
            </li>
            <li className="flex items-start gap-2">
              <span className="mt-1 text-olive">•</span>
              <span>
                <strong>Otono:</strong> los dias se acortan, las sillas &quot;entran&quot; → se atrasa el reloj.
              </span>
            </li>
            <li className="flex items-start gap-2">
              <span className="mt-1 text-olive">•</span>
              <span>
                En ingles: <em>&quot;Spring forward, fall back&quot;</em> (primavera adelante, otono atras).
              </span>
            </li>
          </ul>
        </div>

        {/* Timeline */}
        <div className="mt-8">
          <h3 className="mb-4 text-lg font-semibold text-forest-dark">
            Horarios durante el ano {YEAR}
          </h3>
          <div className="relative">
            <div className="absolute left-4 top-0 h-full w-0.5 bg-border"></div>
            <div className="space-y-6">
              <div className="relative pl-10">
                <div className="absolute left-2 top-1 h-5 w-5 rounded-full border-2 border-blue-500 bg-white"></div>
                <p className="text-sm text-muted">1 de enero</p>
                <p className="font-medium text-forest-dark">Horario de invierno (UTC+1)</p>
              </div>
              <div className="relative pl-10">
                <div className="absolute left-2 top-1 h-5 w-5 rounded-full border-2 border-yellow-500 bg-yellow-100"></div>
                <p className="text-sm text-muted">{formatDSTDate(springChange.date)}</p>
                <p className="font-medium text-forest-dark">Cambio a horario de verano (UTC+2)</p>
              </div>
              <div className="relative pl-10">
                <div className="absolute left-2 top-1 h-5 w-5 rounded-full border-2 border-blue-500 bg-blue-100"></div>
                <p className="text-sm text-muted">{formatDSTDate(fallChange.date)}</p>
                <p className="font-medium text-forest-dark">Cambio a horario de invierno (UTC+1)</p>
              </div>
              <div className="relative pl-10">
                <div className="absolute left-2 top-1 h-5 w-5 rounded-full border-2 border-blue-500 bg-white"></div>
                <p className="text-sm text-muted">31 de diciembre</p>
                <p className="font-medium text-forest-dark">Horario de invierno (UTC+1)</p>
              </div>
            </div>
          </div>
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
