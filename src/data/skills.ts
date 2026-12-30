import type { Dictionary } from "@/i18n/dictionaries/en";

export type SkillGroup = {
  key: keyof Dictionary["skills"]["groups"];
  items: string[];
};

// Drawn from the stacks of the featured projects and labs.
export const skillGroups: SkillGroup[] = [
  {
    key: "frontend",
    items: ["React", "TypeScript", "Next.js", "Angular", "Vite", "Tailwind CSS", "HTMX", "Alpine.js", "React Router", "Leaflet", "PWA"],
  },
  {
    key: "backend",
    items: ["Python", "Java", "Django", "FastAPI", "Spring Boot", "GraphQL (Strawberry)", "SQLAlchemy", "Alembic", "REST APIs", "Redis", "Celery", "Background jobs (ARQ)", "WebSockets (Channels)", "Server-Sent Events", "JWT auth", "SMTP email"],
  },
  {
    key: "data",
    items: ["PostgreSQL", "PostGIS", "MongoDB", "Oracle (PL/SQL)", "Flyway", "XGBoost", "scikit-learn", "pandas", "Explainable AI"],
  },
  {
    key: "devops",
    items: ["Docker", "Docker Compose", "GitHub Actions", "nginx", "Azure VMs", "Let's Encrypt", "Ansible", "Linux (Ubuntu Server)", "VirtualBox"],
  },
  {
    key: "quality",
    items: ["pytest", "Hypothesis", "JUnit", "Testcontainers", "Vitest", "Playwright", "axe accessibility checks", "Lighthouse CI", "Testing Library", "ESLint", "Ruff", "mypy", "SonarCloud", "i18n (EN / SI / TA)"],
  },
];
