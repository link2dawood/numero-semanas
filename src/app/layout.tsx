import type { Metadata } from "next";
import localFont from "next/font/local";
import CookieConsent from "@/components/CookieConsent";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import SiteChrome from "@/components/SiteChrome";
import WebMCPTools from "@/components/WebMCPTools";
import { SITE_URL } from "@/lib/site";
import { isoWeek, parseIsoDate } from "@/lib/weeks";
import "./globals.css";

// Latin subsets of the Google Fonts variable files, kept in the repo so a build
// never depends on fonts.googleapis.com. Licences: src/app/fonts/OFL-*.txt.
// "optional" instead of "swap": a font that arrives after the first paint is kept
// for the next page, because swapping it in re-wrapped lines and moved the
// calendar (CLS up to 0.14 on desktop).
const playfair = localFont({
  src: [
    { path: "./fonts/playfair-display-latin.woff2", weight: "400 700", style: "normal" },
    { path: "./fonts/playfair-display-latin-italic.woff2", weight: "400 700", style: "italic" },
  ],
  variable: "--font-playfair",
  display: "optional",
  adjustFontFallback: "Times New Roman",
});

const plusJakarta = localFont({
  src: [{ path: "./fonts/plus-jakarta-sans-latin.woff2", weight: "300 800", style: "normal" }],
  variable: "--font-jakarta",
  display: "optional",
  adjustFontFallback: "Arial",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "NumeroSemanas – Semana actual",
  description:
    "Consulta el número de semana actual en España, explora calendarios ISO, festivos y semanas pares o impares.",
  other: {
    google: "notranslate",
    // Search for Agents discovery meta tags
    "agent:instructions": "Busca contenido sobre semanas ISO, calendarios, festivos y herramientas de fecha en España.",
    "agent:endpoint": `${SITE_URL}/.well-known/search?q={query}`,
    "agent:method": "GET",
    "agent:documentation": `${SITE_URL}/.well-known/search`,
  },
};

function todayInMadrid(): Date {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Europe/Madrid",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(new Date());
  const values = Object.fromEntries(parts.map(({ type, value }) => [type, value]));
  return parseIsoDate(`${values.year}-${values.month}-${values.day}`)!;
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const today = todayInMadrid();
  const { week, year: weekYear } = isoWeek(today);
  const year = today.getFullYear();

  return (
    <html lang="es-ES" translate="no" suppressHydrationWarning className={`${playfair.variable} ${plusJakarta.variable} scroll-smooth`}>
      <body className="min-h-screen antialiased">
        <WebMCPTools />
        <SiteChrome>
          <Header week={week} weekYear={weekYear} />
        </SiteChrome>
        {children}
        <SiteChrome>
          <Footer year={year} />
          <CookieConsent />
        </SiteChrome>
      </body>
    </html>
  );
}
