import { describe, expect, it } from "vitest";
import { consolidatedRedirects, yearAliasRedirects } from "@/lib/redirects";
import { SITE_URL } from "@/lib/site";
import sitemap from "./sitemap";

describe("sitemap", () => {
  const paths = sitemap().map(({ url }) => url.slice(SITE_URL.length) || "/");

  it("lists no URL that redirects", () => {
    const redirected = new Set([...consolidatedRedirects, ...yearAliasRedirects].map(({ source }) => source));
    expect(paths.filter((path) => redirected.has(path))).toEqual([]);
  });

  it("keeps the holiday pages the old URLs redirect to", () => {
    expect(paths).toEqual(expect.arrayContaining(["/festivos/2026", "/festivos/2027"]));
  });
});
