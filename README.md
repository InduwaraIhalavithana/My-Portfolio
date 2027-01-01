# My Portfolio

Projects, labs, research, case studies, my CV and a free study guide. Light and dark themes with a blue "Aurora" look.

**[Visit the site](https://induwara-ihalavithana.vercel.app)** · **[Study guide](https://induwara-ihalavithana.vercel.app/guide)**

![Next.js](https://img.shields.io/badge/Next.js-1E40AF?style=for-the-badge&logo=nextdotjs&logoColor=white) ![React](https://img.shields.io/badge/React-1E40AF?style=for-the-badge&logo=react&logoColor=white) ![TypeScript](https://img.shields.io/badge/TypeScript-1E40AF?style=for-the-badge&logo=typescript&logoColor=white) ![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-1E40AF?style=for-the-badge&logo=tailwindcss&logoColor=white) ![Vitest](https://img.shields.io/badge/Vitest-1E40AF?style=for-the-badge&logo=vitest&logoColor=white) ![Vercel](https://img.shields.io/badge/Vercel-1E40AF?style=for-the-badge&logo=vercel&logoColor=white)

Built with Next.js 16 (App Router, Cache Components), React 19, TypeScript, Tailwind CSS v4, shadcn/ui, Motion, MDX and Vitest.

[![Portfolio home page](docs/home-aurora.png)](https://induwara-ihalavithana.vercel.app)

## Study guide

For future full-stack, AI, ML and deep learning engineers: **26 slide decks, 398 topics** in three tracks.

- One slide per topic: meaning, analogy, real scenario, when to use it and a visual
- A tool guide, recap and short quiz per deck
- Role paths, practice projects and free resources

## Run it locally

Needs Node.js 22. Then `npm install`, `npm run dev` and open http://localhost:3000.

| Command | What it does |
|---|---|
| `npm run build` | Production build, static pages |
| `npm run lint`, `npm run typecheck`, `npm test` | Checks, also run in CI with the build |
| `npm run cv` | Rebuilds the CV PDF from `cv/cv.html` (needs Chrome or Edge) |

Pushing to `main` deploys to Vercel. Old `/en`, `/si` and `/ta` addresses redirect.

## Editing content

Wording and facts are kept apart, and tests fail if a text is missing.

| File | Holds |
|---|---|
| `src/i18n/dictionaries/en.ts` | All text on the site, except the case studies and the study guide |
| `src/i18n/case-studies/en.ts` | Case-study text |
| `src/data/site.ts` | Name, links, photo |
| `src/data/projects.ts` | Project facts: links, covers, stack, stat values |
| `src/data/case-studies.ts` | Case-study pages for each project |
| `src/data/labs.ts` | Lab facts: repo link, cover and slides (in `public/labs`), demo post link, stack |
| `src/data/research.ts` | Research facts: official title, authors, poster files |
| `src/data/guide/` | Study guide structure: decks, topics, visuals, quiz answers, tool lists |
| `src/i18n/guide/en/` | Study guide wording (tests check every deck and slide has its text) |
| `src/data/skills.ts` | Skill groups |
| `cv/cv.html` | CV source (rebuild the PDF with `npm run cv`) |


## Security and performance

- Security headers are set in `next.config.ts`. There is no Content-Security-Policy on purpose: a nonce-based one would stop the pages being static.
- Inline `style=` only for values computed in code; no `ad-` class names (ad blockers hide them).
- Lighthouse on the live site, phone, median of 3 (30 December 2026): performance 85 home, 87 guide, 96 deck and case study; accessibility, best practices and SEO 100. Kaspersky's injected script lowers local scores; block it with `blockedUrlPatterns: ["*kaspersky*"]`.
- History and open items: [docs/plans/REDESIGN-PLAN.md](docs/plans/REDESIGN-PLAN.md).
