import { existsSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { caseStudies, shotsOf } from "@/data/case-studies";
import { caseEn } from "./en";

function leaves(value: unknown, path = ""): [string, string][] {
  if (value && typeof value === "object") {
    return Object.entries(value).flatMap(([k, v]) => leaves(v, path ? `${path}.${k}` : k));
  }
  return [[path, String(value)]];
}

describe("case studies", () => {
  it("has no empty strings", () => {
    expect(leaves(caseEn).filter(([, v]) => v.trim() === "")).toEqual([]);
  });

  it.each(caseStudies)("$name has a reason per tool, a caption per picture and every file on disk", (c) => {
    expect(caseEn.items[c.slug].tools).toHaveLength(c.tools.length);
    expect(caseEn.items[c.slug].shots).toHaveLength(c.shots.count);
    for (const src of shotsOf(c)) expect(existsSync(join(process.cwd(), "public", src))).toBe(true);
  });

  it.each(caseStudies)("$name links only into its own repository", (c) => {
    for (const l of c.links) expect(l.href.startsWith(`${c.repo}/`) || l.href.startsWith(`${c.repo}#`)).toBe(true);
  });
});
