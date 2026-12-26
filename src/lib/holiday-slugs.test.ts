import { describe, expect, it } from "vitest";
import { HOLIDAY_SLUGS, findHoliday, holidayPageHref, substituteMondayText } from "./holiday-slugs";
import { nationalHolidaysForYear } from "./holidays";

describe("enlaces a páginas de festivos", () => {
  it("enlaza cada festivo nacional de 2025 a 2028 con una página que existe", () => {
    for (let year = 2025; year <= 2028; year += 1) {
      const holidays = nationalHolidaysForYear(year);
      for (const holiday of holidays.filter((item) => item.type === "day_off")) {
        const href = holidayPageHref(holiday);
        expect(href, `${holiday.name} ${year}`).not.toBeNull();
        const slug = href!.split("/").at(-1)!;
        expect(Object.keys(HOLIDAY_SLUGS)).toContain(slug);
        expect(findHoliday(holidays, slug)).not.toBeNull();
      }
    }
  });

  it("explica el lunes sustitutivo en la página del festivo que cae en domingo", () => {
    for (let year = 2025; year <= 2028; year += 1) {
      const holidays = nationalHolidaysForYear(year);
      for (const monday of holidays.filter((item) => item.observanceDate)) {
        const slug = holidayPageHref(monday)!.split("/").at(-1)!;
        const text = substituteMondayText(holidays, findHoliday(holidays, slug)!);
        expect(text, monday.name).toContain(`${Number(monday.date.slice(8))} de`);
      }
    }
    const holidays = nationalHolidaysForYear(2027);
    expect(substituteMondayText(holidays, findHoliday(holidays, "reyes")!)).toBeNull();
  });

  it("usa el festivo correcto y no enlaza años sin página", () => {
    expect(holidayPageHref({ name: "Epifanía del Señor", date: "2027-01-06" })).toBe("/festivos/2027/reyes");
    expect(holidayPageHref({ name: "Lunes siguiente a Todos los Santos", date: "2026-11-02" }))
      .toBe("/festivos/2026/todos-los-santos");
    expect(holidayPageHref({ name: "Epifanía del Señor", date: "2030-01-06" })).toBeNull();
  });
});
