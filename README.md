# My Portfolio

Personal portfolio of **Induwara Ihalavithana**: full-stack projects, labs, research, case studies and a free study guide,
in English, Sinhala and Tamil, with light and dark themes and the "Aurora" look (blue lead colour, drifting colour blobs;
all motion is off under reduced motion).

**Live:** https://induwara-ihalavithana.vercel.app (deployed on Vercel; every push to `main` redeploys)

[![Portfolio home page](docs/home-aurora.png)](https://induwara-ihalavithana.vercel.app)

## Study guide

A free study guide for students who want to become full-stack, AI, ML or deep learning engineers:
https://induwara-ihalavithana.vercel.app/en/guide (also in [Sinhala](https://induwara-ihalavithana.vercel.app/si/guide) and [Tamil](https://induwara-ihalavithana.vercel.app/ta/guide)).

- **31 slide decks, 397 topics** in four tracks: Foundations, Full-stack, AI / ML / DL, and Working as an engineer (principles, SDLC and requirements, teamwork, documentation)
- Each deck: a guide character, one slide per topic (meaning, analogy, real scenario, when to use it, plus a diagram, chart, table, code or comparison), a toolbox of today's tools with how to choose, a recap and an optional short quiz
- Role paths (full-stack, AI, ML, DL engineer), practice projects by level and free resources
- Deep links to a slide (`/en/guide/backend#12`), arrow keys and swipe

**Stack:** Next.js 16 (App Router, Cache Components) · React 19 · TypeScript · Tailwind CSS v4 · shadcn/ui · Motion · MDX · Vitest · deployed on Vercel

## Run it locally

Needs Node.js 22.

```bash
npm install
npm run dev
```

Open http://localhost:3000. It redirects to `/en`, `/si` or `/ta` (the visitor's last choice, else their browser language).

## Scripts

| Command | What it does |
|---|---|
| `npm run dev` | Dev server with hot reload |
| `npm run build` | Production build (pages are prerendered as static HTML) |
| `npm run lint` | ESLint |
| `npm run typecheck` | Generates Next.js route types, then runs `tsc` |
| `npm test` | Vitest + Testing Library |
| `npm run cv` | Rebuilds `public/cv/Induwara-Ihalavithana-CV.pdf` from `cv/cv.html` (needs Chrome or Edge) |

CI (`.github/workflows/ci.yml`) runs lint, typecheck, tests and build on every push.

## Security and performance notes

- `next.config.ts` sends `X-Content-Type-Options`, `X-Frame-Options: DENY`, `Referrer-Policy`, `Permissions-Policy` and
  `Cross-Origin-Opener-Policy`, and hides `X-Powered-By`. There is no Content-Security-Policy on purpose: a nonce-based
  one forces dynamic rendering and the pages would stop being static.
- No inline `style=` attributes and no `ad-` class names (an ad blocker hides them); external links use `rel="noreferrer"`.
- `npm audit` is clean. Lighthouse (mobile, production build) scores about 94 on `/en`; the home page's JavaScript is
  almost all framework code, and `motion` is loaded only on the guide pages.
- When running Lighthouse on a PC with Kaspersky, block its injected script (`blockedUrlPatterns: ["*kaspersky*"]`),
  or the scores read much lower than the site's real ones.
- Design history, checks and open items: `docs/plans/REDESIGN-PLAN.md`.

## Editing content

Wording and facts are kept apart:

| File | Holds |
|---|---|
| `src/i18n/dictionaries/en.ts` | All English text; defines the shape the other languages must match |
| `src/i18n/dictionaries/si.ts`, `ta.ts` | Sinhala and Tamil text |
| `src/data/site.ts` | Name, links, photo |
| `src/data/projects.ts` | Project facts: links, covers, stack, stat values |
| `src/data/case-studies.ts` | Case-study pages for each project |
| `src/data/labs.ts` | Lab facts: repo link, cover and slides (in `public/labs`), demo post link, stack |
| `src/data/research.ts` | Research facts: official title, authors, poster files |
| `src/data/guide/` | Study guide structure: decks, topics, visuals, quiz answers, tool lists |
| `src/i18n/guide/{en,si,ta}/` | Study guide wording, one folder per language (tests check every language has the same keys) |
| `src/data/skills.ts` | Skill groups |
| `cv/cv.html` | CV source (rebuild the PDF with `npm run cv`) |

Change a sentence in all three dictionaries. Tests fail if a language misses a string, has an empty one,
or has English left in a Sinhala or Tamil sentence.

## Layout

```
src/
  app/[lang]/     root layout and home page, rendered once per language
    guide/        study guide: deck list and the slide player (/guide/[deck])
    projects/     case-study pages        labs/   lab pages
  app/            global styles (theme tokens), fonts, 404, sitemap
  i18n/           locales, dictionaries, getDictionary
  proxy.ts        redirects "/" to the right language
  components/     header, footer, project card, hero effects (aurora background, pointer effects, role line, counters)
    sections/     hero, projects, labs, guide teaser, skills, research, about, contact
    case-study/   case-study page pieces
    guide/        slides, charts and diagrams, deck grid, role paths
    ui/           shadcn/ui components
  data/           site content
  lib/, test/     helpers and test setup
cv/               CV source and build script (cv/private/ is git-ignored)
docs/             README screenshot
```
