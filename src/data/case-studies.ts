import { labs, type LabSlug } from "./labs";
import { projects, type Accent, type ProjectSlug } from "./projects";

export type CaseSlug = ProjectSlug | LabSlug;
export type LinkKind =
  | "gallery"
  | "docs"
  | "decisions"
  | "rules"
  | "quality"
  | "security"
  | "api"
  | "playbook"
  | "troubleshooting";

export type CaseStudy = {
  slug: CaseSlug;
  kind: "projects" | "labs";
  name: string;
  accent: Accent;
  cover: string;
  repo: string;
  demo?: string;
  // Reasons come from the case-study dictionary, in the same order.
  tools: string[];
  shots: { dir: string; count: number; width: number; height: number };
  // Extra reading in the repository; labels come from the dictionary.
  links: { kind: LinkKind; href: string }[];
};

// Reasons and facts come from each repository's README and decision records.
const extras: Record<CaseSlug, Pick<CaseStudy, "tools" | "shots" | "links">> = {
  smartagri: {
    tools: [
      "React",
      "TypeScript",
      "FastAPI",
      "Random Forest + XGBoost",
      "PostgreSQL",
      "Redis + Celery",
      "WebSockets",
      "Open-Meteo",
      "Docker + nginx",
      "Playwright + axe",
      "GitHub Actions",
      "Azure",
    ],
    shots: { dir: "/case-studies/smartagri", count: 6, width: 1440, height: 810 },
    links: [
      { kind: "gallery", href: "https://github.com/Ravindu08/SmartAgri/blob/main/SCREENSHOTS.md" },
      { kind: "docs", href: "https://github.com/Ravindu08/SmartAgri/blob/main/DOCS.md" },
    ],
  },
  "sharing-excess": {
    tools: [
      "Django",
      "HTMX + Alpine.js",
      "PostgreSQL + PostGIS",
      "Celery + Redis",
      "Django Channels (WebSockets)",
      "Web Push",
      "Playwright + axe",
      "Docker + GitHub Actions",
    ],
    shots: { dir: "/case-studies/sharing-excess", count: 6, width: 1440, height: 900 },
    links: [
      { kind: "gallery", href: "https://github.com/InduwaraIhalavithana/Sharing-Excess/tree/master/docs/screenshots" },
      { kind: "decisions", href: "https://github.com/InduwaraIhalavithana/Sharing-Excess/tree/master/docs/adr" },
      { kind: "rules", href: "https://github.com/InduwaraIhalavithana/Sharing-Excess/blob/master/docs/rules.md" },
      { kind: "quality", href: "https://github.com/InduwaraIhalavithana/Sharing-Excess/blob/master/docs/quality.md" },
      { kind: "security", href: "https://github.com/InduwaraIhalavithana/Sharing-Excess/blob/master/docs/security.md" },
    ],
  },
  conferencehub: {
    tools: [
      "Next.js + TypeScript",
      "GraphQL (Strawberry)",
      "FastAPI",
      "MongoDB",
      "Redis",
      "ARQ worker",
      "httpOnly cookies",
      "Playwright + Lighthouse",
    ],
    shots: { dir: "/case-studies/conferencehub", count: 6, width: 1440, height: 900 },
    links: [
      { kind: "gallery", href: "https://github.com/InduwaraIhalavithana/Conference-Manager/tree/master/docs/screenshots" },
      {
        kind: "docs",
        href: "https://github.com/InduwaraIhalavithana/Conference-Manager/blob/master/docs/FEATURES_AND_TECH.md",
      },
      { kind: "decisions", href: "https://github.com/InduwaraIhalavithana/Conference-Manager/tree/master/docs/adr" },
      { kind: "api", href: "https://github.com/InduwaraIhalavithana/Conference-Manager/blob/master/docs/graphql-schema.md" },
      {
        kind: "security",
        href: "https://github.com/InduwaraIhalavithana/Conference-Manager/blob/master/docs/security-checklist.md",
      },
    ],
  },
  "network-automation": {
    tools: ["Ansible", "Netplan", "YAML", "SSH", "Ubuntu Server", "VirtualBox"],
    shots: { dir: "/labs/network-automation", count: 6, width: 1601, height: 900 },
    links: [
      {
        kind: "playbook",
        href: "https://github.com/InduwaraIhalavithana/Network-Automation-Lab/blob/main/ansible/playbook.yml",
      },
      {
        kind: "troubleshooting",
        href: "https://github.com/InduwaraIhalavithana/Network-Automation-Lab#troubleshooting-problems-i-actually-hit",
      },
    ],
  },
};

export const caseStudies: CaseStudy[] = [
  ...projects.map((p) => ({ ...p, ...extras[p.slug], kind: "projects" as const })),
  ...labs.map((l) => ({ ...l, ...extras[l.slug], kind: "labs" as const, accent: "conf" as const })),
];

export const caseStudiesOf = (kind: CaseStudy["kind"]) => caseStudies.filter((c) => c.kind === kind);

export const findCaseStudy = (kind: CaseStudy["kind"], slug: string) =>
  caseStudies.find((c) => c.kind === kind && c.slug === slug);

export const shotsOf = (c: CaseStudy) =>
  Array.from({ length: c.shots.count }, (_, i) => `${c.shots.dir}/${i + 1}.webp`);
