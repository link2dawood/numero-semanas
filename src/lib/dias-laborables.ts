/**
 * Working days calculation for Spain.
 * Working days = total days - weekends - national holidays
 */

import { nationalHolidaysForYear } from "./holidays";
import { dateToIso } from "./weeks";

export type MonthWorkingDays = {
  month: number;
  monthName: string;
  totalDays: number;
  weekends: number;
  holidays: number;
  workingDays: number;
  workingHours: number; // Assuming 8-hour workday
};

export type YearWorkingDays = {
  year: number;
  months: MonthWorkingDays[];
  totals: {
    totalDays: number;
    weekends: number;
    holidays: number;
    workingDays: number;
    workingHours: number;
  };
};

const MONTH_NAMES = [
  "Enero", "Febrero", "Marzo", "Abril", "Mayo", "Junio",
  "Julio", "Agosto", "Septiembre", "Octubre", "Noviembre", "Diciembre"
];

function getDaysInMonth(year: number, month: number): number {
  return new Date(year, month + 1, 0).getDate();
}

function countWeekendsInMonth(year: number, month: number): number {
  const daysInMonth = getDaysInMonth(year, month);
  let weekends = 0;

  for (let day = 1; day <= daysInMonth; day++) {
    const date = new Date(year, month, day);
    const dayOfWeek = date.getDay();
    if (dayOfWeek === 0 || dayOfWeek === 6) {
      weekends++;
    }
  }

  return weekends;
}

function countHolidaysInMonth(year: number, month: number, holidays: Set<string>): number {
  const daysInMonth = getDaysInMonth(year, month);
  let count = 0;

  for (let day = 1; day <= daysInMonth; day++) {
    const date = new Date(year, month, day);
    const dateStr = dateToIso(date);
    const dayOfWeek = date.getDay();

    // Only count holidays that fall on weekdays
    if (holidays.has(dateStr) && dayOfWeek !== 0 && dayOfWeek !== 6) {
      count++;
    }
  }

  return count;
}

export function calculateWorkingDays(year: number): YearWorkingDays {
  const holidays = nationalHolidaysForYear(year)
    // El lunes que sustituye a un festivo en domingo no es festivo en toda España.
    .filter(h => h.type === "day_off" && !h.observanceDate)
    .map(h => h.date);
  const holidaySet = new Set(holidays);

  const months: MonthWorkingDays[] = [];

  for (let month = 0; month < 12; month++) {
    const totalDays = getDaysInMonth(year, month);
    const weekends = countWeekendsInMonth(year, month);
    const holidaysInMonth = countHolidaysInMonth(year, month, holidaySet);
    const workingDays = totalDays - weekends - holidaysInMonth;

    months.push({
      month: month + 1,
      monthName: MONTH_NAMES[month],
      totalDays,
      weekends,
      holidays: holidaysInMonth,
      workingDays,
      workingHours: workingDays * 8,
    });
  }

  const totals = {
    totalDays: months.reduce((sum, m) => sum + m.totalDays, 0),
    weekends: months.reduce((sum, m) => sum + m.weekends, 0),
    holidays: months.reduce((sum, m) => sum + m.holidays, 0),
    workingDays: months.reduce((sum, m) => sum + m.workingDays, 0),
    workingHours: months.reduce((sum, m) => sum + m.workingHours, 0),
  };

  return { year, months, totals };
}

export function getQuarterlyWorkingDays(data: YearWorkingDays): { quarter: number; workingDays: number; workingHours: number }[] {
  return [
    {
      quarter: 1,
      workingDays: data.months.slice(0, 3).reduce((sum, m) => sum + m.workingDays, 0),
      workingHours: data.months.slice(0, 3).reduce((sum, m) => sum + m.workingHours, 0),
    },
    {
      quarter: 2,
      workingDays: data.months.slice(3, 6).reduce((sum, m) => sum + m.workingDays, 0),
      workingHours: data.months.slice(3, 6).reduce((sum, m) => sum + m.workingHours, 0),
    },
    {
      quarter: 3,
      workingDays: data.months.slice(6, 9).reduce((sum, m) => sum + m.workingDays, 0),
      workingHours: data.months.slice(6, 9).reduce((sum, m) => sum + m.workingHours, 0),
    },
    {
      quarter: 4,
      workingDays: data.months.slice(9, 12).reduce((sum, m) => sum + m.workingDays, 0),
      workingHours: data.months.slice(9, 12).reduce((sum, m) => sum + m.workingHours, 0),
    },
  ];
}
