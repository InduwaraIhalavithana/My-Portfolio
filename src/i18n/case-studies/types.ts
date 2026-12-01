import type { CaseSlug, CaseStudy, LinkKind } from "@/data/case-studies";

export type CaseText = {
  problem: string[];
  solution: string[];
  // Why each tool was chosen; same order as `tools` in src/data/case-studies.ts.
  tools: string[];
  challenges: { problem: string; fix: string }[];
  limits: string[];
  shots: string[];
};

export type CaseStudyText = {
  back: string;
  problem: string;
  solution: string;
  tools: string;
  toolsIntro: string;
  challenges: string;
  hard: string;
  fix: string;
  limits: string;
  screens: Record<CaseStudy["kind"], string>;
  screensNote: Record<CaseStudy["kind"], string>;
  openImage: string;
  links: string;
  next: string;
  linkLabels: Record<LinkKind, string>;
  items: Record<CaseSlug, CaseText>;
};
