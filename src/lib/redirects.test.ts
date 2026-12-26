import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { consolidatedRedirects, yearAliasRedirects } from "./redirects";

const SRC = join(__dirname, "..");
const sources = [...consolidatedRedirects, ...yearAliasRedirects].map(({ source }) => source);

describe("internal links", () => {
  it("never point to a URL that redirects", () => {
    const files = readdirSync(SRC, { recursive: true, encoding: "utf8" })
      .filter((file) => /\.tsx?$/.test(file) && !/\.test\.tsx?$/.test(file) && !file.endsWith("redirects.ts"));
    const bad = files.flatMap((file) => {
      const text = readFileSync(join(SRC, file), "utf8");
      const literal = sources.filter((source) => new RegExp(`["'\`]${source}(?=["'\`#?])`).test(text));
      const template = /\/festivos-\$\{[^}]*\}(?!\.ics)[`#?]/.test(text) ? ["/festivos-${year}"] : [];
      return [...literal, ...template].map((link) => `${file}: ${link}`);
    });
    expect(bad).toEqual([]);
  });
});
