// @vitest-environment node
import { getRedirectUrl, unstable_getResponseFromNextConfig } from "next/experimental/testing/server";
import { describe, expect, it } from "vitest";
import nextConfig from "../../next.config";
import { site } from "@/data/site";
import sitemap from "./sitemap";

const visit = (path: string, headers = {}, cookies = {}) =>
  unstable_getResponseFromNextConfig({ url: site.url + path, nextConfig, headers, cookies });

const pages = sitemap().map((entry) => new URL(entry.url).pathname);

// Shared links, search results and printed CVs still use the old addresses with a language in front.
describe("old language addresses", () => {
  it("covers every kind of page", () => {
    expect(pages).toEqual(
      expect.arrayContaining(["/", "/guide", "/guide/dsa", "/projects/smartagri", "/labs/network-automation"]),
    );
  });

  it.each(["en", "si", "ta"])("sends every /%s address to the same page for good", async (lang) => {
    for (const page of pages) {
      const res = await visit(page === "/" ? `/${lang}` : `/${lang}${page}`);
      expect(res.status).toBe(308);
      expect(getRedirectUrl(res)).toBe(site.url + page);
    }
  });

  // An optional path (":path*") gives an empty address for the bare "/en", which browsers show as a blank page.
  it("never builds an empty address", async () => {
    const rules = await nextConfig.redirects!();
    for (const { destination } of rules) expect(destination).not.toMatch(/^\/:\w+[*?]$/);
  });

  it("keeps the query string", async () => {
    expect(getRedirectUrl(await visit("/ta/guide/dsa?ref=cv"))).toBe(`${site.url}/guide/dsa?ref=cv`);
  });

  it("leaves the pages themselves alone, whatever the browser language or the old cookie says", async () => {
    for (const page of [...pages, "/enterprise", "/fr"]) {
      const res = await visit(page, { "accept-language": "ta-LK,ta;q=0.9" }, { lang: "si" });
      expect(getRedirectUrl(res)).toBeNull();
    }
  });
});
