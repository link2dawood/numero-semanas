type MoonPhaseName =
  | "Luna nueva"
  | "Cuarto creciente"
  | "Luna llena"
  | "Cuarto menguante";

export type MoonPhase = {
  date: Date;
  phase: MoonPhaseName;
};

const SYNODIC_MONTH = 29.530588861;
const UNIX_EPOCH_JULIAN_DAY = 2_440_587.5;

export function moonPhasesForYear(year: number): MoonPhase[] {
  if (!Number.isInteger(year) || year < 1 || year > 9999) return [];

  const januaryFirst = Date.UTC(year, 0, 1);
  const approximateLunation = Math.floor(
    (januaryFirst / 86_400_000 +
      UNIX_EPOCH_JULIAN_DAY -
      2_451_550.09766) /
      SYNODIC_MONTH,
  );
  const phases: MoonPhase[] = [];
  const names: MoonPhaseName[] = [
    "Luna nueva",
    "Cuarto creciente",
    "Luna llena",
    "Cuarto menguante",
  ];

  for (let lunation = approximateLunation - 2; lunation <= approximateLunation + 15; lunation += 1) {
    for (let quarter = 0; quarter < 4; quarter += 1) {
      const date = phaseDate(lunation + quarter / 4);
      if (date.getFullYear() === year) {
        phases.push({ date, phase: names[quarter] });
      }
    }
  }
  return phases.sort((first, second) => first.date.getTime() - second.date.getTime());
}

const sin = (degrees: number) => Math.sin((degrees * Math.PI) / 180);
const cos = (degrees: number) => Math.cos((degrees * Math.PI) / 180);

/**
 * Jean Meeus, Astronomical Algorithms (2.ª ed.), capítulo 49: términos
 * periódicos propios de luna nueva, luna llena y cuartos, más los planetarios.
 * `k` es entero en luna nueva, +0.25 creciente, +0.5 llena y +0.75 menguante.
 * El resultado está en Tiempo Terrestre.
 */
function phaseJulianDay(k: number): number {
  const T = k / 1236.85;
  const T2 = T * T;
  const T3 = T2 * T;
  const T4 = T3 * T;
  const jde = 2_451_550.09766 + SYNODIC_MONTH * k + 0.00015437 * T2 - 0.00000015 * T3 + 0.00000000073 * T4;
  const E = 1 - 0.002516 * T - 0.0000074 * T2;
  const M = 2.5534 + 29.1053567 * k - 0.0000014 * T2 - 0.00000011 * T3;
  const Mp = 201.5643 + 385.81693528 * k + 0.0107582 * T2 + 0.00001238 * T3 - 0.000000058 * T4;
  const F = 160.7108 + 390.67050284 * k - 0.0016118 * T2 - 0.00000227 * T3 + 0.000000011 * T4;
  const Om = 124.7746 - 1.56375588 * k + 0.0020672 * T2 + 0.00000215 * T3;
  const frac = Math.round((k - Math.floor(k)) * 4) / 4;

  let c: number;
  if (frac === 0 || frac === 0.5) {
    const full = frac === 0.5;
    c =
      (full ? -0.40614 : -0.4072) * sin(Mp) +
      (full ? 0.17302 : 0.17241) * E * sin(M) +
      (full ? 0.01614 : 0.01608) * sin(2 * Mp) +
      (full ? 0.01043 : 0.01039) * sin(2 * F) +
      (full ? 0.00734 : 0.00739) * E * sin(Mp - M) -
      (full ? 0.00515 : 0.00514) * E * sin(Mp + M) +
      (full ? 0.00209 : 0.00208) * E * E * sin(2 * M) -
      0.00111 * sin(Mp - 2 * F) -
      0.00057 * sin(Mp + 2 * F) +
      0.00056 * E * sin(2 * Mp + M) -
      0.00042 * sin(3 * Mp) +
      0.00042 * E * sin(M + 2 * F) +
      0.00038 * E * sin(M - 2 * F) -
      0.00024 * E * sin(2 * Mp - M) -
      0.00017 * sin(Om) -
      0.00007 * sin(Mp + 2 * M) +
      0.00004 * sin(2 * Mp - 2 * F) +
      0.00004 * sin(3 * M) +
      0.00003 * sin(Mp + M - 2 * F) +
      0.00003 * sin(2 * Mp + 2 * F) -
      0.00003 * sin(Mp + M + 2 * F) +
      0.00003 * sin(Mp - M + 2 * F) -
      0.00002 * sin(Mp - M - 2 * F) -
      0.00002 * sin(3 * Mp + M) +
      0.00002 * sin(4 * Mp);
  } else {
    c =
      -0.62801 * sin(Mp) +
      0.17172 * E * sin(M) -
      0.01183 * E * sin(Mp + M) +
      0.00862 * sin(2 * Mp) +
      0.00804 * sin(2 * F) +
      0.00454 * E * sin(Mp - M) +
      0.00204 * E * E * sin(2 * M) -
      0.0018 * sin(Mp - 2 * F) -
      0.0007 * sin(Mp + 2 * F) -
      0.0004 * sin(3 * Mp) -
      0.00034 * E * sin(2 * Mp - M) +
      0.00032 * E * sin(M + 2 * F) +
      0.00032 * E * sin(M - 2 * F) -
      0.00028 * E * E * sin(Mp + 2 * M) +
      0.00027 * E * sin(2 * Mp + M) -
      0.00017 * sin(Om) -
      0.00005 * sin(Mp - M - 2 * F) +
      0.00004 * sin(2 * Mp + 2 * F) -
      0.00004 * sin(Mp + M + 2 * F) +
      0.00004 * sin(Mp - 2 * M) +
      0.00003 * sin(Mp + M - 2 * F) +
      0.00003 * sin(3 * M) +
      0.00002 * sin(2 * Mp - 2 * F) +
      0.00002 * sin(Mp - M + 2 * F) -
      0.00002 * sin(3 * Mp + M);
    const W =
      0.00306 -
      0.00038 * E * cos(M) +
      0.00026 * cos(Mp) -
      0.00002 * cos(Mp - M) +
      0.00002 * cos(Mp + M) +
      0.00002 * cos(2 * F);
    c += frac === 0.25 ? W : -W;
  }

  const planetary: [number, number][] = [
    [0.000325, 299.77 + 0.107408 * k - 0.009173 * T2],
    [0.000165, 251.88 + 0.016321 * k],
    [0.000164, 251.83 + 26.651886 * k],
    [0.000126, 349.42 + 36.412478 * k],
    [0.00011, 84.66 + 18.206239 * k],
    [0.000062, 141.74 + 53.303771 * k],
    [0.00006, 207.14 + 2.453732 * k],
    [0.000056, 154.84 + 7.30686 * k],
    [0.000047, 34.52 + 27.261239 * k],
    [0.000042, 207.19 + 0.121824 * k],
    [0.00004, 291.34 + 1.844379 * k],
    [0.000037, 161.72 + 24.198154 * k],
    [0.000035, 239.56 + 25.513099 * k],
    [0.000023, 331.55 + 3.592518 * k],
  ];
  for (const [coef, arg] of planetary) c += coef * sin(arg);
  return jde + c;
}

/** Delta T en segundos (Espenak y Meeus, ajustado para 2005-2050). */
function deltaTSeconds(year: number): number {
  const t = year - 2000;
  return 62.92 + 0.32217 * t + 0.005589 * t * t;
}

/** Instante de la fase en UTC. */
function phaseDate(k: number): Date {
  const terrestrial = (phaseJulianDay(k) - UNIX_EPOCH_JULIAN_DAY) * 86_400_000;
  return new Date(terrestrial - deltaTSeconds(2000 + k / 12.3685) * 1000);
}
