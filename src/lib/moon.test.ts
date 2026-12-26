import { describe, expect, it } from "vitest";
import { moonPhasesForYear } from "./moon";

describe("lunar phases", () => {
  it("returns chronological phases for a calendar year", () => {
    const phases = moonPhasesForYear(2026);
    expect(phases.length).toBeGreaterThan(45);
    expect(phases.every((phase) => phase.date.getUTCFullYear() === 2026)).toBe(true);
    expect(phases).toEqual(
      [...phases].sort((first, second) => first.date.getTime() - second.date.getTime()),
    );
  });

  it("calculates a new moon near the known January 2026 conjunction", () => {
    const newMoon = moonPhasesForYear(2026).find(
      (phase) =>
        phase.phase === "Luna nueva" &&
        phase.date.getUTCMonth() === 0,
    );
    expect(newMoon).toBeDefined();
    expect(newMoon?.date.getUTCDate()).toBe(18);
  });

  // NASA, Six Millennium Catalog of Phases of the Moon (UT), checked 2026-12-26:
  // https://eclipse.gsfc.nasa.gov/phase/phases2001.html
  it.each([
    ["Luna nueva", "2027-01-07T20:24Z"],
    ["Cuarto creciente", "2027-01-15T20:34Z"],
    ["Luna llena", "2027-01-22T12:17Z"],
    ["Cuarto menguante", "2027-01-29T10:55Z"],
    ["Luna nueva", "2027-02-06T15:56Z"],
    ["Cuarto creciente", "2027-02-14T07:58Z"],
    ["Luna llena", "2027-02-20T23:23Z"],
    ["Cuarto menguante", "2027-02-28T05:16Z"],
    ["Luna nueva", "2027-03-08T09:29Z"],
    ["Cuarto creciente", "2027-03-15T16:25Z"],
    ["Luna llena", "2027-03-22T10:44Z"],
    ["Cuarto menguante", "2027-03-30T00:54Z"],
  ])("matches NASA for %s at %s within two minutes", (phase, iso) => {
    const expected = Date.parse(iso);
    const gaps = moonPhasesForYear(2027)
      .filter((item) => item.phase === phase)
      .map((item) => Math.abs(item.date.getTime() - expected) / 60_000);
    expect(Math.min(...gaps)).toBeLessThanOrEqual(2);
  });

  it("returns no phases for an invalid year", () => {
    expect(moonPhasesForYear(0)).toEqual([]);
  });
});
