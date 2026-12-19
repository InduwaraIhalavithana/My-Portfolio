import type { Dictionary } from "@/i18n/dictionaries/en";

export type SkillGroup = {
  key: keyof Dictionary["skills"]["groups"];
  items: string[];
};

// Drawn from the stacks of the featured projects and labs. Tool names are the same in every language.
export const skillGroups: SkillGroup[] = [
  {
    key: "frontend",
    items: ["React", "TypeScript", "Next.js", "Vite", "Tailwind CSS", "HTMX", "Alpine.js", "React Router", "Leaflet", "PWA"],
  },
  {
    key: "backend",
    items: ["Python", "Django", "FastAPI", "GraphQL (Strawberry)", "SQLAlchemy", "Alembic", "REST APIs", "Redis", "Celery", "Background jobs (ARQ)", "WebSockets (Channels)", "Server-Sent Events", "JWT auth", "SMTP email"],
  },
  {
    key: "data",
    items: ["PostgreSQL", "PostGIS", "MongoDB", "XGBoost", "scikit-learn", "pandas", "Explainable AI"],
  },
  {
    key: "devops",
    items: ["Docker", "Docker Compose", "GitHub Actions", "nginx", "Azure VMs", "Let's Encrypt", "Ansible", "Linux (Ubuntu Server)", "VirtualBox"],
  },
  {
    key: "quality",
    items: ["pytest", "Hypothesis", "Vitest", "Playwright", "axe accessibility checks", "Lighthouse CI", "Testing Library", "ESLint", "Ruff", "mypy", "SonarCloud", "i18n (EN / SI / TA)"],
  },
];
