import { readFileSync } from "node:fs";
import { expect, it } from "vitest";

// Joined emoji contain U+200D, which the Sinhala and Tamil fonts cover. In a site-wide font list, one such emoji
// downloads about 240 KB of fonts and slows /guide on phones.
it("keeps the Sinhala and Tamil fonts out of the site-wide font lists", () => {
  const css = readFileSync("src/app/globals.css", "utf8");
  const list = (name: string) => css.match(new RegExp(`--font-${name}:([^;]+);`))?.[1];
  for (const name of ["sans", "mono", "heading"]) {
    expect(list(name), name).toBeTruthy();
    expect(list(name), name).not.toMatch(/sinhala|tamil/);
  }
  expect(list("multilingual")).toMatch(/sinhala.*tamil/);
});
