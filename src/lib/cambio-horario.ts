/**
 * Daylight Saving Time (DST) dates for Spain/Europe.
 * EU follows the same schedule: last Sunday of March (spring forward)
 * and last Sunday of October (fall back).
 */

export type DSTChange = {
  date: Date;
  type: "spring" | "fall";
  changeDescription: string;
  timeChange: string;
  newOffset: string;
};

function getLastSundayOfMonth(year: number, month: number): Date {
  // month is 0-indexed (0 = January, 2 = March, 9 = October)
  const lastDay = new Date(year, month + 1, 0);
  const dayOfWeek = lastDay.getDay();
  const lastSunday = new Date(lastDay);
  lastSunday.setDate(lastDay.getDate() - dayOfWeek);
  return lastSunday;
}

export function getDSTChanges(year: number): DSTChange[] {
  const springForward = getLastSundayOfMonth(year, 2); // March
  springForward.setHours(2, 0, 0, 0);

  const fallBack = getLastSundayOfMonth(year, 9); // October
  fallBack.setHours(3, 0, 0, 0);

  return [
    {
      date: springForward,
      type: "spring",
      changeDescription: "Se adelanta 1 hora",
      timeChange: "A las 2:00 seran las 3:00",
      newOffset: "UTC+2 (CEST - Horario de verano)",
    },
    {
      date: fallBack,
      type: "fall",
      changeDescription: "Se atrasa 1 hora",
      timeChange: "A las 3:00 seran las 2:00",
      newOffset: "UTC+1 (CET - Horario de invierno)",
    },
  ];
}

export function formatDSTDate(date: Date): string {
  return date.toLocaleDateString("es-ES", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

export function getDaysUntilNextChange(year: number): { days: number; change: DSTChange } | null {
  const now = new Date();
  const changes = getDSTChanges(year);

  for (const change of changes) {
    if (change.date > now) {
      const diff = change.date.getTime() - now.getTime();
      const days = Math.ceil(diff / (1000 * 60 * 60 * 24));
      return { days, change };
    }
  }

  // Check next year
  const nextYearChanges = getDSTChanges(year + 1);
  if (nextYearChanges.length > 0) {
    const diff = nextYearChanges[0].date.getTime() - now.getTime();
    const days = Math.ceil(diff / (1000 * 60 * 60 * 24));
    return { days, change: nextYearChanges[0] };
  }

  return null;
}
