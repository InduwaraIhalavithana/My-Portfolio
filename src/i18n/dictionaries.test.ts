import { describe, expect, it } from "vitest";
import { labs } from "@/data/labs";
import { projects } from "@/data/projects";
import { research } from "@/data/research";
import { caseEn } from "./case-studies/en";
import { en } from "./dictionaries/en";

// Every leaf path with its value, e.g. ["hero.stats.0", "Full-stack platforms"].
function leaves(value: unknown, path = ""): [string, unknown][] {
  if (value && typeof value === "object") {
    return Object.entries(value).flatMap(([k, v]) => leaves(v, path ? `${path}.${k}` : k));
  }
  return [[path, value]];
}

describe("dictionary", () => {
  it("has no empty strings", () => {
    expect(leaves(en).filter(([, v]) => typeof v !== "string" || v.trim() === "")).toEqual([]);
  });

  // The site is in English only; the study guide's translation slide is the one place with other scripts.
  it("has no Sinhala or Tamil letters", () => {
    expect(leaves({ en, caseEn }).filter(([, v]) => /[\u0D80-\u0DFF\u0B80-\u0BFF]/.test(v as string))).toEqual([]);
  });

  it("labels every project stat, lab slide and research technology", () => {
    for (const p of projects) expect(en.projects.items[p.slug].stats).toHaveLength(p.stats.length);
    for (const l of labs) expect(en.labs.items[l.slug].slides).toHaveLength(l.slides.length);
    for (const r of research) {
      expect(en.research.items[r.slug].technologies).toHaveLength(r.technologies.length);
      expect(en.research.items[r.slug].slides).toHaveLength(r.slides.length);
    }
  });
});

// Claims the owner decided on (2026-12-30): they must match the CV and keep private details out.
describe("facts", () => {
  it("calls the group projects group projects", () => {
    expect(caseEn.items["sharing-excess"].limits.join(" ")).toContain("Group project, later rebuilt individually");
    expect(caseEn.items["network-automation"].limits.join(" ")).toContain("A group project");
    expect(en.labs.items["network-automation"].summary).toContain("group project");
    expect(en.labs.items["network-automation"].summary).not.toMatch(/\bI\b/);
    expect(en.labs.solvedTitle).not.toMatch(/\bI\b/);
  });

  it("does not promise a live deployment and asks for an internship, like the CV", () => {
    expect(en.about.p1End).toContain("Then I build it and test it.");
    expect(en.contact.text).toContain("software engineering internships");
  });

  it("does not describe the research data or name who shares it", () => {
    const progress = en.research.items["pharma-supply-chain"].progress.join(" ");
    expect(progress).not.toMatch(/collect|data|NMRA|SPC|MSD|hospital|pharmacy/i);
  });
});
