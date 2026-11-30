import type { Dictionary } from "@/i18n/dictionaries/en";

export type SkillGroup = {
  key: keyof Dictionary["skills"]["groups"];
  color: "primary" | "agri" | "share" | "conf" | "spark";
  items: string[];
};

// Drawn from the stacks of the featured projects and labs. Tool names are the same in every language.
export const skillGroups: SkillGroup[] = [
  {
    key: "frontend",
    color: "conf",
    items: ["React", "TypeScript", "Next.js", "Vite", "Tailwind CSS", "HTMX", "Alpine.js", "React Router", "Leaflet", "PWA"],
  },
  {
    key: "backend",
    color: "agri",
    items: ["Python", "Django", "FastAPI", "GraphQL (Strawberry)", "SQLAlchemy", "Alembic", "REST APIs", "Redis", "Celery", "Background jobs (ARQ)", "WebSockets (Channels)", "Server-Sent Events", "JWT auth", "SMTP email"],
  },
  {
    key: "data",
    color: "spark",
    items: ["PostgreSQL", "PostGIS", "MongoDB", "XGBoost", "scikit-learn", "pandas", "Explainable AI"],
  },
  {
    key: "devops",
    color: "share",
    items: ["Docker", "Docker Compose", "GitHub Actions", "nginx", "Azure VMs", "Let's Encrypt", "Ansible", "Linux (Ubuntu Server)", "VirtualBox"],
  },
  {
    key: "quality",
    color: "primary",
    items: ["pytest", "Hypothesis", "Vitest", "Playwright", "axe accessibility checks", "Lighthouse CI", "Testing Library", "ESLint", "Ruff", "mypy", "SonarCloud", "i18n (EN / SI / TA)"],
  },
];
