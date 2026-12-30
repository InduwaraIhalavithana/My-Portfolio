import type { Dictionary } from "@/i18n/dictionaries/en";

export type ProjectSlug = keyof Dictionary["projects"]["items"];

export type Project = {
  slug: ProjectSlug;
  name: string;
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
    cover: "/projects/smartagri-cover.jpg",
    demo: "https://lnkd.in/p/gjkBFh8F",
    stack: [
      "React",
      "TypeScript",
      "FastAPI",
      "PostgreSQL",
      "XGBoost",
      "Redis",
      "Celery",
      "Playwright",
      "Docker",
      "GitHub Actions",
      "Azure",
    ],
    stats: ["3", "3", "25"],
    repo: "https://github.com/Ravindu08/SmartAgri",
  },
  {
    slug: "sharing-excess",
    name: "Sharing Excess",
    cover: "/projects/sharing-excess-v3-cover.png",
    demo: "https://lnkd.in/p/gKSmPbYW",
    stack: ["Django", "HTMX", "PostgreSQL", "PostGIS", "Celery", "WebSockets", "Playwright", "GitHub Actions"],
    stats: ["698", "189", "3"],
    repo: "https://github.com/InduwaraIhalavithana/Sharing-Excess",
  },
  {
    slug: "conferencehub",
    name: "ConferenceHub",
    cover: "/projects/conferencehub-v3-cover.png",
    demo: "https://lnkd.in/p/gj-ebwA3",
    stack: ["Next.js", "TypeScript", "GraphQL", "FastAPI", "MongoDB", "Redis", "GitHub Actions"],
    stats: ["3", "232", "3"],
    repo: "https://github.com/InduwaraIhalavithana/Conference-Manager",
  },
  {
    slug: "landalert",
    name: "LandAlert",
    cover: "/projects/landalert-cover.png",
    demo: "https://lnkd.in/p/gw75mq8S",
    stack: ["Java", "Spring Boot", "Angular", "TypeScript", "Oracle", "PL/SQL", "Flyway", "Playwright", "Docker", "GitHub Actions"],
    stats: ["1,256", "340", "3"],
    repo: "https://github.com/InduwaraIhalavithana/LandAlert",
  },
];
