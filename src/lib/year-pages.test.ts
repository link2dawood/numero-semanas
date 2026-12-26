import { existsSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import sitemap from "@/app/sitemap";
import { getDSTChanges } from "./cambio-horario";
import { calculateWorkingDays } from "./dias-laborables";
import { getSource, nationalHolidaysForYear } from "./holidays";
import { calculatePuentes } from "./puentes";
import { PLANNING_YEARS, SITE_URL } from "./site";

const YEARS = [2028, 2029, 2030, 2031, 2032, 2033, 2034, 2035];
const paths = new Set(sitemap().map(({ url }) => url.slice(SITE_URL.length)));

describe("páginas anuales hasta 2035", () => {
  it("publica cada festivo, semana y página de planificación en el sitemap", () => {
    for (const year of YEARS) {
      for (const path of [
        `/festivos/${year}`, `/festivos/${year}/viernes-santo`, `/festivos/${year}/navidad`,
        `/semana/1/${year}`, `/semanas/${year}`, `/calendario/${year}`,
        `/puentes-${year}`, `/cambio-horario-${year}`, `/dias-laborables-${year}`, `/fases-lunares-${year}`,
      ]) expect(paths, path).toContain(path);
    }
  });

  it("tiene una ruta por cada año de planificación", () => {
    for (const year of PLANNING_YEARS) {
      for (const family of ["puentes", "cambio-horario", "dias-laborables"]) {
        expect(existsSync(join(__dirname, "..", "app", `${family}-${year}`, "page.tsx"))).toBe(true);
      }
    }
  });

  it("no publica calendarios autonómicos que aún no se han decidido", () => {
    expect(paths).toContain("/festivos/cataluna/2028");
    expect([...paths].filter((path) => /^\/festivos\/[a-z-]+\/(2029|203\d)$/.test(path))).toEqual([]);
  });

  it("no da fechas de modificación futuras", () => {
    const latest = new Date("2026-12-26").getTime();
    for (const { lastModified } of sitemap()) expect(new Date(lastModified!).getTime()).toBeLessThanOrEqual(latest);
  });

  it("calcula Viernes Santo y marca los lunes como dependientes de la comunidad", () => {
    const goodFridays = YEARS.map((year) => nationalHolidaysForYear(year).find(({ name }) => name === "Viernes Santo")!.date);
    expect(goodFridays).toEqual([
      "2028-04-14", "2029-03-30", "2030-04-19", "2031-04-11", "2032-03-26", "2033-04-15", "2034-04-07", "2035-03-23",
    ]);
    for (const year of YEARS) {
      expect(getSource(year)).toBeUndefined();
      const holidays = nationalHolidaysForYear(year);
      expect(holidays.filter((item) => !item.observanceDate)).toHaveLength(10);
      for (const monday of holidays.filter((item) => item.observanceDate)) expect(monday.name).toContain("(según la comunidad)");
    }
  });

  it("cuenta como laborable el lunes que solo es festivo en algunas comunidades", () => {
    // 2033: Fiesta del Trabajo y Navidad caen en domingo; Reyes, Viernes Santo,
    // Asunción, Todos los Santos, Constitución, Fiesta Nacional e Inmaculada, en laborable.
    expect(calculateWorkingDays(2033).totals.holidays).toBe(7);
    // 16 de agosto de 2027: solo festivo en algunas comunidades.
    expect(calculateWorkingDays(2027).months[7].holidays).toBe(0);
  });

  it("cambia la hora el último domingo de marzo y de octubre", () => {
    for (const year of YEARS) {
      for (const { date } of getDSTChanges(year)) {
        expect(date.getDay()).toBe(0);
        expect(date.getDate()).toBeGreaterThanOrEqual(25);
      }
    }
    expect(calculatePuentes(2029).every(({ holidayDate }) => holidayDate.getDay() >= 2 && holidayDate.getDay() <= 4)).toBe(true);
  });
});
