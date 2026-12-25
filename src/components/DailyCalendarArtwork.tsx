"use client";

import { useSyncExternalStore } from "react";

const artworkByDay: Readonly<Record<string, { image: string; caption: string; alt: string; width: number; height: number }>> = {
  "2026-12-25": {
    image: "/calendar-art/2026-12-25.webp",
    caption: "¡Feliz Navidad! Viernes, 25 de diciembre de 2026 · Semana 52 (par), del 21 al 27 de diciembre de 2026.",
    alt: "Felicitación de Navidad: semana 52, viernes 25 de diciembre de 2026, del 21 al 27 de diciembre, semana par, NumeroSemanas.es.",
    width: 1672,
    height: 941,
  },
};

export function dailyArtworkForDay(day: string) {
  return artworkByDay[day] ?? null;
}

export function madridDayKey(date = new Date()): string {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Europe/Madrid",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(date);
  const values = Object.fromEntries(parts.map(({ type, value }) => [type, value]));
  return `${values.year}-${values.month}-${values.day}`;
}

function subscribe(onChange: () => void) {
  const id = setInterval(onChange, 60_000);
  document.addEventListener("visibilitychange", onChange);
  return () => {
    clearInterval(id);
    document.removeEventListener("visibilitychange", onChange);
  };
}

export default function DailyCalendarArtwork({ today }: { today: string }) {
  // Match the server snapshot during hydration, then use Madrid's live day
  // to remove yesterday's artwork from cached documents and open tabs.
  const liveDay = useSyncExternalStore(subscribe, () => madridDayKey(), () => today);
  const artwork = dailyArtworkForDay(liveDay);
  if (!artwork) return null;
  return (
    <figure className="mx-auto max-w-[840px] text-center print:hidden" itemScope itemType="https://schema.org/ImageObject">
      {/* Fixed-size, preoptimized static artwork; not sent to image optimization at request time. */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img itemProp="contentUrl" src={artwork.image} alt={artwork.alt} width={artwork.width}
        height={artwork.height} loading="lazy" decoding="async" className="block h-auto w-full rounded-xl" />
      <figcaption itemProp="caption" className="mt-2 text-sm text-muted">{artwork.caption}</figcaption>
    </figure>
  );
}
