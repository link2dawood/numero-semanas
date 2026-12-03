import type { Metadata } from "next";
import Breadcrumbs from "@/components/Breadcrumbs";
import ChristmasCountdown from "@/components/calculators/ChristmasCountdown";
import FaqBlock from "@/components/FaqBlock";
import JsonLd from "@/components/JsonLd";
import RelatedLinks from "@/components/RelatedLinks";
import { SITE_URL } from "@/lib/site";
import { faqPageJsonLd } from "@/lib/structured-data";

const currentYear = new Date().getFullYear();
const targetYear = new Date().getMonth() === 11 && new Date().getDate() > 25
  ? currentYear + 1
  : currentYear;

export const metadata: Metadata = {
  title: `Dias hasta Navidad ${targetYear} — Cuenta atras | NumeroSemanas`,
  description: `¿Cuantos dias faltan para Navidad ${targetYear}? Cuenta atras en tiempo real con dias, horas, minutos y segundos hasta el 25 de diciembre.`,
  alternates: { canonical: "/dias-hasta-navidad" },
  openGraph: {
    type: "website",
    locale: "es_ES",
    url: `${SITE_URL}/dias-hasta-navidad`,
    title: `Cuenta atras hasta Navidad ${targetYear}`,
    description: `Dias, horas y minutos que faltan para el 25 de diciembre de ${targetYear}.`,
    siteName: "NumeroSemanas",
  },
};

const faqs = [
  {
    question: `¿Cuantos dias faltan para Navidad ${targetYear}?`,
    answer: `La cuenta atras en esta pagina se actualiza en tiempo real. Muestra los dias, horas, minutos y segundos exactos hasta la medianoche del 25 de diciembre de ${targetYear}.`,
  },
  {
    question: "¿Es el 25 de diciembre festivo en toda Espana?",
    answer:
      "Si, el <strong>25 de diciembre (Navidad)</strong> es festivo nacional en toda Espana. Es uno de los 8 festivos nacionales que se celebran en todas las comunidades autonomas.",
  },
  {
    question: "¿Cuando empieza oficialmente la Navidad en Espana?",
    answer:
      "Tradicionalmente, la temporada navidena en Espana comienza con la <strong>Loteria de Navidad</strong> (22 de diciembre) y termina el <strong>6 de enero</strong> (Dia de Reyes). El 24 de diciembre (Nochebuena) y el 25 (Navidad) son los dias centrales.",
  },
  {
    question: "¿Que otros festivos hay cerca de Navidad?",
    answer:
      "Ademas del 25 de diciembre, son festivos nacionales el <strong>6 de diciembre</strong> (Dia de la Constitucion), el <strong>8 de diciembre</strong> (Inmaculada Concepcion), el <strong>1 de enero</strong> (Ano Nuevo) y el <strong>6 de enero</strong> (Epifania/Reyes).",
  },
];

const relatedLinks = [
  { label: "Dias hasta Ano Nuevo", href: "/dias-hasta-ano-nuevo" },
  { label: "Dias hasta verano", href: "/dias-hasta-verano" },
  { label: `Festivos ${targetYear}`, href: `/festivos/${targetYear}` },
  { label: `Calendario ${targetYear}`, href: `/calendario/${targetYear}` },
];

const structuredData = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  name: `Dias hasta Navidad ${targetYear}`,
  description: `Cuenta atras en tiempo real hasta el 25 de diciembre de ${targetYear}.`,
  url: `${SITE_URL}/dias-hasta-navidad`,
  isPartOf: {
    "@type": "WebSite",
    name: "NumeroSemanas",
    url: SITE_URL,
  },
};

export default function ChristmasCountdownPage() {
  return (
    <>
      <main className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8">
        <Breadcrumbs
          items={[
            { label: "Inicio", href: "/" },
            { label: "Calculadoras", href: "/calculadoras" },
            { label: "Dias hasta Navidad" },
          ]}
        />

        <header className="mb-8 mt-6">
          <span className="inline-block rounded-full bg-red-100 px-3 py-1 text-sm font-medium text-red-800">
            Cuenta atras
          </span>
          <h1 className="mt-4 font-heading text-4xl font-bold tracking-tight text-forest-dark sm:text-5xl">
            ¿Cuantos dias faltan para Navidad?
          </h1>
          <p className="mt-3 text-lg text-muted">
            Cuenta atras en tiempo real hasta el 25 de diciembre.
            Incluye dias, horas, minutos y segundos.
          </p>
        </header>

        <ChristmasCountdown />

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
