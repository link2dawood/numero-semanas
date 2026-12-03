/**
 * Moon phase calculations using a simplified synodic month algorithm.
 * The lunar cycle is approximately 29.53 days.
 */

export type MoonPhase = {
  date: Date;
  phase: "new" | "first_quarter" | "full" | "last_quarter";
  phaseName: string;
  emoji: string;
};

// Known new moon date for reference (January 11, 2024)
const KNOWN_NEW_MOON = new Date(2024, 0, 11, 11, 57);
const SYNODIC_MONTH = 29.53058867; // Days in a lunar cycle

function getJulianDate(date: Date): number {
  return date.getTime() / 86400000 + 2440587.5;
}

function getMoonAge(date: Date): number {
  const knownJD = getJulianDate(KNOWN_NEW_MOON);
  const targetJD = getJulianDate(date);
  const daysSince = targetJD - knownJD;
  return ((daysSince % SYNODIC_MONTH) + SYNODIC_MONTH) % SYNODIC_MONTH;
}

function findPhaseDate(year: number, month: number, targetAge: number): Date | null {
  const startDate = new Date(year, month, 1);
  const endDate = new Date(year, month + 1, 0);

  for (let d = new Date(startDate); d <= endDate; d.setDate(d.getDate() + 1)) {
    const age = getMoonAge(d);
    const prevAge = getMoonAge(new Date(d.getTime() - 86400000));

    // Check if we crossed the target age
    if (
      (prevAge > age && (prevAge >= targetAge || age <= targetAge)) || // Wrapped around
      (prevAge <= targetAge && age >= targetAge) // Normal crossing
    ) {
      return new Date(d);
    }
  }
  return null;
}

export function getMoonPhasesForYear(year: number): MoonPhase[] {
  const phases: MoonPhase[] = [];

  // Phase ages: New (0), First Quarter (7.38), Full (14.76), Last Quarter (22.14)
  const phaseTargets = [
    { age: 0, phase: "new" as const, name: "Luna nueva", emoji: "🌑" },
    { age: 7.38, phase: "first_quarter" as const, name: "Cuarto creciente", emoji: "🌓" },
    { age: 14.76, phase: "full" as const, name: "Luna llena", emoji: "🌕" },
    { age: 22.14, phase: "last_quarter" as const, name: "Cuarto menguante", emoji: "🌗" },
  ];

  // Calculate phases for each month
  for (let month = 0; month < 12; month++) {
    for (const target of phaseTargets) {
      const date = findPhaseDate(year, month, target.age);
      if (date && date.getFullYear() === year) {
        // Avoid duplicates
        const exists = phases.some(
          p => p.phase === target.phase &&
               Math.abs(p.date.getTime() - date.getTime()) < 86400000 * 2
        );
        if (!exists) {
          phases.push({
            date,
            phase: target.phase,
            phaseName: target.name,
            emoji: target.emoji,
          });
        }
      }
    }
  }

  // Sort by date
  return phases.sort((a, b) => a.date.getTime() - b.date.getTime());
}

export function getMoonPhasesForMonth(year: number, month: number): MoonPhase[] {
  const allPhases = getMoonPhasesForYear(year);
  return allPhases.filter(p => p.date.getMonth() === month);
}

export function formatMoonDate(date: Date): string {
  return date.toLocaleDateString("es-ES", {
    weekday: "long",
    day: "numeric",
    month: "long",
  });
}

export function getCurrentMoonPhase(): { phase: string; illumination: number; emoji: string } {
  const age = getMoonAge(new Date());
  const illumination = Math.round((1 - Math.cos(age / SYNODIC_MONTH * 2 * Math.PI)) / 2 * 100);

  if (age < 1.85) return { phase: "Luna nueva", illumination, emoji: "🌑" };
  if (age < 7.38) return { phase: "Creciente", illumination, emoji: "🌒" };
  if (age < 9.23) return { phase: "Cuarto creciente", illumination, emoji: "🌓" };
  if (age < 14.76) return { phase: "Gibosa creciente", illumination, emoji: "🌔" };
  if (age < 16.61) return { phase: "Luna llena", illumination, emoji: "🌕" };
  if (age < 22.14) return { phase: "Gibosa menguante", illumination, emoji: "🌖" };
  if (age < 24.0) return { phase: "Cuarto menguante", illumination, emoji: "🌗" };
  return { phase: "Menguante", illumination, emoji: "🌘" };
}
