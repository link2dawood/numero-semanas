/**
 * Bridge holidays (puentes) calculation for Spain.
 * A "puente" is when a holiday falls on Tuesday or Thursday,
 * creating a potential 4-day weekend by taking Monday or Friday off.
 */

import { nationalHolidaysForYear } from "./holidays";
import { capitalize, weekdayName } from "./weeks";

export type Puente = {
  holiday: string;
  holidayDate: Date;
  bridgeDate: Date;
  bridgeDay: string;
  totalDays: number;
  description: string;
  type: "puente" | "acueducto" | "megapuente";
};

function getDayOfWeek(date: Date): number {
  return date.getDay(); // 0 = Sunday, 1 = Monday, ..., 6 = Saturday
}

function addDays(date: Date, days: number): Date {
  const result = new Date(date);
  result.setDate(result.getDate() + days);
  return result;
}

function formatDate(date: Date): string {
  return date.toLocaleDateString("es-ES", {
    day: "numeric",
    month: "long",
  });
}

export function calculatePuentes(year: number): Puente[] {
  const holidays = nationalHolidaysForYear(year).filter(h => h.type === "day_off");
  const puentes: Puente[] = [];

  for (const holiday of holidays) {
    const date = new Date(holiday.date);
    const dayOfWeek = getDayOfWeek(date);

    // Tuesday holiday - bridge on Monday (take 1 day, get 4-day weekend)
    if (dayOfWeek === 2) {
      puentes.push({
        holiday: holiday.name,
        holidayDate: date,
        bridgeDate: addDays(date, -1),
        bridgeDay: "lunes",
        totalDays: 4,
        description: `${holiday.name} cae en martes. Tomando el lunes libre, consigues 4 dias de descanso.`,
        type: "puente",
      });
    }

    // Thursday holiday - bridge on Friday (take 1 day, get 4-day weekend)
    if (dayOfWeek === 4) {
      puentes.push({
        holiday: holiday.name,
        holidayDate: date,
        bridgeDate: addDays(date, 1),
        bridgeDay: "viernes",
        totalDays: 4,
        description: `${holiday.name} cae en jueves. Tomando el viernes libre, consigues 4 dias de descanso.`,
        type: "puente",
      });
    }

    // Wednesday holiday - "acueducto" (take 2 days for 5-day weekend)
    if (dayOfWeek === 3) {
      puentes.push({
        holiday: holiday.name,
        holidayDate: date,
        bridgeDate: addDays(date, -1), // Take Mon-Tue or Thu-Fri
        bridgeDay: "lunes y martes (o jueves y viernes)",
        totalDays: 5,
        description: `${holiday.name} cae en miercoles. Tomando 2 dias libres, puedes conseguir 5 dias de descanso.`,
        type: "acueducto",
      });
    }
  }

  // Check for "megapuentes" - consecutive holidays or very close holidays
  const sortedPuentes = puentes.sort((a, b) => a.holidayDate.getTime() - b.holidayDate.getTime());

  // Sort by holiday date
  return sortedPuentes;
}

export function countPuentesByType(puentes: Puente[]): { puentes: number; acueductos: number } {
  return {
    puentes: puentes.filter(p => p.type === "puente").length,
    acueductos: puentes.filter(p => p.type === "acueducto").length,
  };
}

export function getTotalBridgeDays(puentes: Puente[]): number {
  // Days you need to take off to maximize puentes
  return puentes.reduce((sum, p) => {
    if (p.type === "puente") return sum + 1;
    if (p.type === "acueducto") return sum + 2;
    return sum;
  }, 0);
}

export function getTotalVacationDays(puentes: Puente[]): number {
  // Total days off you get
  return puentes.reduce((sum, p) => sum + p.totalDays, 0);
}
