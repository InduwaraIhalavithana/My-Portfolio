import type { Dictionary } from "@/i18n/dictionaries/en";

export type Accent = "agri" | "share" | "conf";
export type ProjectSlug = keyof Dictionary["projects"]["items"];

export type Project = {
  slug: ProjectSlug;
  name: string;
  accent: Accent;
  cover: string;
  stack: string[];
  // Values only; their labels come from the dictionary, in the same order.
  stats: string[];
  repo: string;
  live?: string;
  // LinkedIn post with the demo video; the button appears only when this is set.
  demo?: string;
};

// Facts here come from each project's README; keep them in sync when a project changes.
export const projects: Project[] = [
  {
    slug: "smartagri",
    name: "SmartAgri",
    accent: "agri",
    cover: "/projects/smartagri-cover.jpg",
    demo: "https://lnkd.in/p/g42mwwTA",
    stack: ["React", "TypeScript", "FastAPI", "PostgreSQL", "XGBoost", "Redis", "Celery", "Playwright", "Docker", "GitHub Actions", "Azure"],
    stats: ["3", "3", "25"],
    repo: "https://github.com/Ravindu08/SmartAgri",
  },
  {
    slug: "sharing-excess",
    name: "Sharing Excess",
    accent: "share",
    cover: "/projects/sharing-excess-v3-cover.png",
    // v3 (2026-11): no demo video yet; the v2 video showed the old app.
    stack: ["Django", "HTMX", "PostgreSQL", "PostGIS", "Celery", "WebSockets", "Playwright", "GitHub Actions"],
    stats: ["385", "170", "3"],
    repo: "https://github.com/InduwaraIhalavithana/Sharing-Excess",
  },
  {
    slug: "conferencehub",
    name: "ConferenceHub",
    accent: "conf",
    cover: "/projects/conferencehub-v3-cover.png",
    // v3 (2026-11): no demo video yet; the v2 video showed the old app.
    stack: ["Next.js", "TypeScript", "GraphQL", "FastAPI", "MongoDB", "Redis", "GitHub Actions"],
    stats: ["3", "176", "3"],
    repo: "https://github.com/InduwaraIhalavithana/Conference-Manager",
  },
];
