import { describe, expect, it } from "vitest";
import { MOON_YEARS, easterMoon, moonFaqs, phasesInMadrid } from "./fases-lunares";

describe("fases lunares", () => {
  it("cubre diez años con fases ordenadas dentro de cada año", () => {
    expect(MOON_YEARS).toHaveLength(10);
    for (const year of MOON_YEARS) {
      const phases = phasesInMadrid(year);
      expect(phases.length).toBeGreaterThanOrEqual(48);
      expect(phases.every((item) => item.date.getFullYear() === year)).toBe(true);
    }
  });

  it("sitúa la primera luna llena de 2027 el 22 de enero", () => {
    const full = phasesInMadrid(2027).find((item) => item.phase === "Luna llena")!;
    expect([full.date.getMonth(), full.date.getDate()]).toEqual([0, 22]);
  });

  it("asigna los cuartos a su fecha civil en Madrid", () => {
    const july = phasesInMadrid(2027).find(
      (item) => item.phase === "Cuarto creciente" && item.date.getMonth() === 6,
    )!;
    expect(july.date.getDate()).toBe(10);
  });

  it("compara la Pascua con la luna llena y responde por año", () => {
    expect(easterMoon(2027).follows).toBe(true);
    expect(moonFaqs(2030)[0].question).toBe("¿Cuándo hay luna llena en 2030?");
  });
});
