/**
 * Datos de las páginas /fases-lunares-{año}. Los instantes salen de
 * `moonPhasesForYear` (método de Jean Meeus) y se expresan en hora peninsular
 * española (Europe/Madrid).
 */

import { nationalHolidaysForYear, easterSunday } from "./holidays";
import { moonPhasesForYear } from "./moon";
import { isoWeek } from "./weeks";

export const FIRST_MOON_YEAR = 2027;
export const LAST_MOON_YEAR = 2036;
export const MOON_YEARS = Array.from(
  { length: LAST_MOON_YEAR - FIRST_MOON_YEAR + 1 },
  (_, index) => FIRST_MOON_YEAR + index,
);

export const moonPath = (year: number) => `/fases-lunares-${year}`;

export type PhaseName = "Luna nueva" | "Cuarto creciente" | "Luna llena" | "Cuarto menguante";

export type LocalPhase = {
  instant: Date;
  /** Fecha civil en Madrid, a medianoche local del servidor. */
  date: Date;
  time: string;
  phase: PhaseName;
  week: number;
  weekYear: number;
};

export const MONTH_NAMES = [
  "Enero", "Febrero", "Marzo", "Abril", "Mayo", "Junio",
  "Julio", "Agosto", "Septiembre", "Octubre", "Noviembre", "Diciembre",
];

const madrid = new Intl.DateTimeFormat("en-CA", {
  timeZone: "Europe/Madrid",
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
  hour: "2-digit",
  minute: "2-digit",
  hourCycle: "h23",
});

function toLocal(instant: Date, phase: PhaseName): LocalPhase {
  const rounded = new Date(Math.round(instant.getTime() / 60_000) * 60_000);
  const parts = Object.fromEntries(madrid.formatToParts(rounded).map((part) => [part.type, part.value]));
  const date = new Date(Number(parts.year), Number(parts.month) - 1, Number(parts.day));
  const { week, year } = isoWeek(date);
  return { instant: rounded, date, time: `${parts.hour}:${parts.minute}`, phase, week, weekYear: year };
}

export function phasesInMadrid(year: number): LocalPhase[] {
  return [year - 1, year, year + 1]
    .flatMap((each) => moonPhasesForYear(each))
    .map((item) => toLocal(item.date, item.phase))
    .filter((item) => item.date.getFullYear() === year)
    .sort((a, b) => a.instant.getTime() - b.instant.getTime());
}

export const formatDay = (date: Date) =>
  date.toLocaleDateString("es-ES", { day: "numeric", month: "long" });

export const formatLongDay = (date: Date) =>
  date.toLocaleDateString("es-ES", { weekday: "long", day: "numeric", month: "long" });

/** Segunda luna llena de un mismo mes. */
export function blueMoons(year: number): LocalPhase[] {
  const full = phasesInMadrid(year).filter((item) => item.phase === "Luna llena");
  return full.filter((item, index) => index > 0 && full[index - 1].date.getMonth() === item.date.getMonth());
}

/** Festivos nacionales que coinciden con luna llena o luna nueva. */
export function holidayMoons(year: number) {
  const moons = phasesInMadrid(year).filter((item) => item.phase === "Luna llena" || item.phase === "Luna nueva");
  return nationalHolidaysForYear(year)
    .filter((holiday) => holiday.type === "day_off")
    .flatMap((holiday) =>
      moons
        .filter((moon) => {
          const key = [
            moon.date.getFullYear(),
            String(moon.date.getMonth() + 1).padStart(2, "0"),
            String(moon.date.getDate()).padStart(2, "0"),
          ].join("-");
          return key === holiday.date;
        })
        .map((moon) => ({ holiday, moon })),
    );
}

/**
 * Domingo de Pascua junto a la primera luna llena astronómica desde el 21 de
 * marzo. La Pascua usa el cómputo eclesiástico, así que pueden no coincidir.
 */
export function easterMoon(year: number) {
  const equinox = new Date(year, 2, 21);
  const moon = phasesInMadrid(year).find((item) => item.phase === "Luna llena" && item.date >= equinox)!;
  const easter = easterSunday(year);
  const easterDate = new Date(easter.getFullYear(), easter.getMonth(), easter.getDate());
  const day = moon.date;
  const sunday = new Date(day.getFullYear(), day.getMonth(), day.getDate() + (7 - day.getDay() || 7));
  return { moon, easter: easterDate, follows: sunday.getTime() === easterDate.getTime() };
}

export function moonOverview() {
  return MOON_YEARS.map((year) => {
    const full = phasesInMadrid(year).filter((item) => item.phase === "Luna llena");
    return { year, count: full.length, first: full[0], blue: blueMoons(year) };
  });
}

export function easterText(year: number): string {
  const { moon, easter, follows } = easterMoon(year);
  return `El Domingo de Pascua de ${year} es el ${formatDay(easter)}. La primera luna llena astronómica desde el 21 de marzo es el ${formatLongDay(moon.date)} a las ${moon.time}. ${
    follows
      ? "La Pascua cae el domingo siguiente, aunque su fecha se fija oficialmente con el cómputo eclesiástico."
      : "Este año la Pascua no cae el domingo siguiente, porque su fecha se fija con el cómputo eclesiástico y no con la luna llena astronómica."
  }`;
}

export function holidayText(year: number): string {
  const hits = holidayMoons(year);
  return hits.length
    ? `En ${year} coinciden con una luna llena o nueva: ${hits
        .map(({ holiday, moon }) => `${holiday.name}, ${formatDay(moon.date)} (${moon.phase.toLowerCase()} a las ${moon.time})`)
        .join("; ")}.`
    : `En ${year} ningún festivo nacional coincide con una luna llena o nueva.`;
}

export function moonFaqs(year: number) {
  const phases = phasesInMadrid(year);
  const full = phases.filter((item) => item.phase === "Luna llena");
  const fresh = phases.filter((item) => item.phase === "Luna nueva");
  const blue = blueMoons(year);
  const list = (items: LocalPhase[]) => items.map((item) => `${formatDay(item.date)} (${item.time})`).join(", ");
  return [
    {
      question: `¿Cuándo hay luna llena en ${year}?`,
      answer: `En ${year} hay ${full.length} lunas llenas, en hora peninsular: ${list(full)}.`,
    },
    {
      question: `¿Cuándo hay luna nueva en ${year}?`,
      answer: `Las lunas nuevas de ${year}, en hora peninsular, son: ${list(fresh)}.`,
    },
    {
      question: `¿Hay luna azul en ${year}?`,
      answer: blue.length
        ? `Sí. Se suele llamar luna azul a la segunda luna llena de un mismo mes: en ${year} cae el ${blue.map((item) => formatDay(item.date)).join(" y el ")}.`
        : `No. Se suele llamar luna azul a la segunda luna llena de un mismo mes, y en ${year} ningún mes tiene dos en hora peninsular.`,
    },
    { question: `¿Qué relación tiene la luna llena con la Semana Santa de ${year}?`, answer: easterText(year) },
    { question: `¿Coincide alguna luna con un festivo en ${year}?`, answer: holidayText(year) },
  ];
}
