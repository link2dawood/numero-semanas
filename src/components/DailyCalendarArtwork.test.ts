import { describe, expect, it } from "vitest";
import { dailyArtworkForDay, madridDayKey } from "./DailyCalendarArtwork";

describe("daily calendar artwork", () => {
  it("only shows the dated artwork on December 25", () => {
    expect(dailyArtworkForDay("2026-12-25")?.image).toBe("/calendar-art/2026-12-25.webp");
    for (const day of ["2026-12-24", "2026-12-26", "2026-12-28", "2027-12-25"]) {
      expect(dailyArtworkForDay(day)).toBeNull();
    }
  });
  it("uses Madrid midnight rather than the UTC day", () => {
    expect(madridDayKey(new Date("2026-12-24T23:00:00Z"))).toBe("2026-12-25");
    expect(madridDayKey(new Date("2026-12-25T23:00:00Z"))).toBe("2026-12-26");
  });
});
