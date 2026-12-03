import type { Metadata } from "next";
import Breadcrumbs from "@/components/Breadcrumbs";
import FaqBlock from "@/components/FaqBlock";
import JsonLd from "@/components/JsonLd";
import RelatedLinks from "@/components/RelatedLinks";
import { SITE_URL } from "@/lib/site";
import { faqPageJsonLd } from "@/lib/structured-data";

export const metadata: Metadata = {
  title: "¿Cuantas semanas tiene un mes? — Guia completa | NumeroSemanas",
  description:
    "Un mes tiene entre 4 y 5 semanas. Descubre cuantas semanas tiene cada mes del ano, como calcularlas y la diferencia entre semanas completas y parciales.",
  alternates: { canonical: "/cuantas-semanas-tiene-un-mes" },
  openGraph: {
    type: "website",
    locale: "es_ES",
    url: `${SITE_URL}/cuantas-semanas-tiene-un-mes`,
    title: "¿Cuantas semanas tiene un mes?",
    description: "Un mes tiene entre 4 y 5 semanas. Guia completa con calculos y ejemplos.",
    siteName: "NumeroSemanas",
  },
};

const faqs = [
  {
    question: "¿Cuantas semanas tiene un mes exactamente?",
    answer:
      "Depende del mes. Un mes tiene entre <strong>4 y 5 semanas</strong>. Matematicamente, un mes de 30 dias tiene 4,29 semanas (30 ÷ 7), y un mes de 31 dias tiene 4,43 semanas (31 ÷ 7). Febrero tiene aproximadamente 4 semanas (28 ÷ 7 = 4).",
  },
  {
    question: "¿Cuantas semanas tiene un ano?",
    answer:
      "Un ano tiene <strong>52 semanas completas</strong>, mas 1 dia extra (2 en anos bisiestos). Segun la norma ISO 8601, algunos anos tienen 53 semanas cuando el 1 de enero o el 31 de diciembre caen en jueves.",
  },
  {
    question: "¿Cuantas semanas tiene un trimestre?",
    answer:
      "Un trimestre tiene aproximadamente <strong>13 semanas</strong>. Como un ano tiene 52 semanas, cada trimestre tiene 52 ÷ 4 = 13 semanas.",
  },
  {
    question: "¿Cuantos dias tiene una semana?",
    answer:
      "Una semana tiene exactamente <strong>7 dias</strong>. Segun ISO 8601, la semana comienza en lunes y termina en domingo.",
  },
  {
    question: "¿Que mes tiene mas semanas?",
    answer:
      "Los meses de 31 dias (enero, marzo, mayo, julio, agosto, octubre, diciembre) tienen mas semanas: aproximadamente <strong>4,43 semanas</strong>. Febrero es el mes con menos semanas: solo 4 semanas exactas (o 4,14 en ano bisiesto).",
  },
];

const relatedLinks = [
  { label: "Numeros de semana", href: "/numeros-de-semana" },
  { label: "Semanas pares e impares", href: "/semanas-pares-e-impares" },
  { label: "Calculadora de dias", href: "/calculadora-dias-entre-fechas" },
  { label: "Semana actual", href: "/" },
];

const structuredData = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  name: "¿Cuantas semanas tiene un mes?",
  description: "Guia completa sobre el numero de semanas en un mes.",
  url: `${SITE_URL}/cuantas-semanas-tiene-un-mes`,
  isPartOf: {
    "@type": "WebSite",
    name: "NumeroSemanas",
    url: SITE_URL,
  },
};

const monthData = [
  { name: "Enero", days: 31, weeks: "4,43" },
  { name: "Febrero", days: 28, weeks: "4,00", note: "(4,14 en bisiesto)" },
  { name: "Marzo", days: 31, weeks: "4,43" },
  { name: "Abril", days: 30, weeks: "4,29" },
  { name: "Mayo", days: 31, weeks: "4,43" },
  { name: "Junio", days: 30, weeks: "4,29" },
  { name: "Julio", days: 31, weeks: "4,43" },
  { name: "Agosto", days: 31, weeks: "4,43" },
  { name: "Septiembre", days: 30, weeks: "4,29" },
  { name: "Octubre", days: 31, weeks: "4,43" },
  { name: "Noviembre", days: 30, weeks: "4,29" },
  { name: "Diciembre", days: 31, weeks: "4,43" },
];

export default function CuantasSemanasPage() {
  return (
    <>
      <main className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8">
        <Breadcrumbs
          items={[
            { label: "Inicio", href: "/" },
            { label: "Guias", href: "/numeros-de-semana" },
            { label: "Semanas por mes" },
          ]}
        />

        <header className="mb-8 mt-6">
          <span className="inline-block rounded-full bg-sage-100 px-3 py-1 text-sm font-medium text-sage-800">
            Guia
          </span>
          <h1 className="mt-4 font-heading text-4xl font-bold tracking-tight text-forest-dark sm:text-5xl">
            ¿Cuantas semanas tiene un mes?
          </h1>
          <p className="mt-3 text-lg text-muted">
            Un mes tiene entre 4 y 5 semanas, dependiendo del numero de dias.
            Aqui te explicamos como calcularlo.
          </p>
        </header>

        {/* Quick Answer */}
        <div className="mb-8 rounded-2xl border border-olive-200 bg-olive-50 p-6">
          <h2 className="mb-2 text-xl font-bold text-forest-dark">Respuesta rapida</h2>
          <p className="text-lg text-forest-dark">
            Un mes tiene aproximadamente <strong>4,3 semanas</strong> de media.
            En terminos practicos, todos los meses tienen <strong>4 semanas completas</strong> y algunos dias extra.
          </p>
          <div className="mt-4 grid gap-4 sm:grid-cols-3">
            <div className="rounded-lg bg-white p-3 text-center">
              <p className="text-2xl font-bold text-forest-dark">4</p>
              <p className="text-sm text-muted">Semanas en febrero</p>
            </div>
            <div className="rounded-lg bg-white p-3 text-center">
              <p className="text-2xl font-bold text-forest-dark">4,29</p>
              <p className="text-sm text-muted">Semanas en meses de 30 dias</p>
            </div>
            <div className="rounded-lg bg-white p-3 text-center">
              <p className="text-2xl font-bold text-forest-dark">4,43</p>
              <p className="text-sm text-muted">Semanas en meses de 31 dias</p>
            </div>
          </div>
        </div>

        {/* Table */}
        <div className="mb-8">
          <h2 className="mb-4 text-2xl font-bold text-forest-dark">Semanas por mes</h2>
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-sm">
              <thead>
                <tr className="border-b border-border bg-cream/50">
                  <th className="px-4 py-3 text-left font-semibold text-forest-dark">Mes</th>
                  <th className="px-4 py-3 text-right font-semibold text-forest-dark">Dias</th>
                  <th className="px-4 py-3 text-right font-semibold text-forest-dark">Semanas</th>
                  <th className="px-4 py-3 text-left font-semibold text-forest-dark">Nota</th>
                </tr>
              </thead>
              <tbody>
                {monthData.map((month, index) => (
                  <tr
                    key={month.name}
                    className={`border-b border-border ${index % 2 === 0 ? "bg-white" : "bg-cream/30"}`}
                  >
                    <td className="px-4 py-3 font-medium text-forest-dark">{month.name}</td>
                    <td className="px-4 py-3 text-right text-muted">{month.days}</td>
                    <td className="px-4 py-3 text-right font-semibold text-olive-700">{month.weeks}</td>
                    <td className="px-4 py-3 text-sm text-muted">{month.note || ""}</td>
                  </tr>
                ))}
              </tbody>
              <tfoot>
                <tr className="bg-forest-50 font-semibold">
                  <td className="px-4 py-3 text-forest-dark">Total anual</td>
                  <td className="px-4 py-3 text-right text-forest-dark">365</td>
                  <td className="px-4 py-3 text-right text-olive-700">52,14</td>
                  <td className="px-4 py-3 text-sm text-muted">(52,29 en bisiesto)</td>
                </tr>
              </tfoot>
            </table>
          </div>
        </div>

        {/* How to Calculate */}
        <div className="mb-8 rounded-2xl border border-border bg-white p-6">
          <h2 className="mb-4 text-xl font-bold text-forest-dark">Como calcular las semanas</h2>
          <div className="space-y-4">
            <div className="rounded-lg bg-cream/50 p-4">
              <p className="font-mono text-lg font-semibold text-forest-dark">
                Semanas = Dias del mes ÷ 7
              </p>
            </div>
            <div className="grid gap-4 sm:grid-cols-3">
              <div className="rounded-lg border border-border p-4">
                <p className="text-sm text-muted">Febrero (28 dias)</p>
                <p className="font-mono text-lg">28 ÷ 7 = <strong>4,00</strong></p>
              </div>
              <div className="rounded-lg border border-border p-4">
                <p className="text-sm text-muted">Abril (30 dias)</p>
                <p className="font-mono text-lg">30 ÷ 7 = <strong>4,29</strong></p>
              </div>
              <div className="rounded-lg border border-border p-4">
                <p className="text-sm text-muted">Enero (31 dias)</p>
                <p className="font-mono text-lg">31 ÷ 7 = <strong>4,43</strong></p>
              </div>
            </div>
          </div>
        </div>

        {/* Related Facts */}
        <div className="mb-8 rounded-2xl border border-border bg-cream/50 p-6">
          <h2 className="mb-4 text-xl font-bold text-forest-dark">Datos relacionados</h2>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-lg bg-white p-4">
              <p className="text-3xl font-bold text-forest-dark">52</p>
              <p className="text-sm text-muted">Semanas completas en un ano</p>
            </div>
            <div className="rounded-lg bg-white p-4">
              <p className="text-3xl font-bold text-forest-dark">13</p>
              <p className="text-sm text-muted">Semanas por trimestre</p>
            </div>
            <div className="rounded-lg bg-white p-4">
              <p className="text-3xl font-bold text-forest-dark">7</p>
              <p className="text-sm text-muted">Dias por semana</p>
            </div>
            <div className="rounded-lg bg-white p-4">
              <p className="text-3xl font-bold text-forest-dark">168</p>
              <p className="text-sm text-muted">Horas por semana</p>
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
