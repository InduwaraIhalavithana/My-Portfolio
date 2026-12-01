import { existsSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { caseStudies, shotsOf } from "@/data/case-studies";
import { caseEn } from "./en";
import { caseSi } from "./si";
import { caseTa } from "./ta";

function leaves(value: unknown, path = ""): [string, string][] {
  if (value && typeof value === "object") {
    return Object.entries(value).flatMap(([k, v]) => leaves(v, path ? `${path}.${k}` : k));
  }
  return [[path, String(value)]];
}

describe("case studies", () => {
  it.each([
    ["si", caseSi, /[඀-෿]/],
    ["ta", caseTa, /[஀-௿]/],
  ] as const)("%s matches English and is written in its own script", (_, dict, script) => {
    expect(leaves(dict).map(([p]) => p)).toEqual(leaves(caseEn).map(([p]) => p));
    expect(leaves(dict).filter(([, v]) => v.length > 25 && !script.test(v))).toEqual([]);
  });

  it.each(Object.entries({ en: caseEn, si: caseSi, ta: caseTa }))("%s has no empty strings", (_, dict) => {
    expect(leaves(dict).filter(([, v]) => v.trim() === "")).toEqual([]);
  });

  it.each(caseStudies)("$name has a reason per tool, a caption per picture and every file on disk", (c) => {
    for (const dict of [caseEn, caseSi, caseTa]) {
      expect(dict.items[c.slug].tools).toHaveLength(c.tools.length);
      expect(dict.items[c.slug].shots).toHaveLength(c.shots.count);
    }
    for (const src of shotsOf(c)) expect(existsSync(join(process.cwd(), "public", src))).toBe(true);
  });

  it.each(caseStudies)("$name links only into its own repository", (c) => {
    for (const l of c.links) expect(l.href.startsWith(`${c.repo}/`) || l.href.startsWith(`${c.repo}#`)).toBe(true);
  });
});
