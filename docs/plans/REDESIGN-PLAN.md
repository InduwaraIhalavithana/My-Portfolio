# Portfolio redesign plan (written 2026-12-19)

Status 2026-12-19: **home page rebuilt twice; second version is the "bold editorial" direction the owner chose**
(uncommitted). Phases 3, 4 and 5 done (uncommitted). **Phases 6a-6e are built; only the owner's items (proofreading, original portrait, Lighthouse, scaling, commit) remain.**

Owner feedback on the first version (calm, neutral): "needs a better redesign" - too plain, colours, layout/spacing. Owner
chose "Bold editorial".

Current system: a deep indigo band (`.tone-deep`, same in both themes, slightly more violet in dark) for header, hero,
labs, contact and footer; stone/ink page for projects, skills, research, about; a solid violet band for the study-guide
teaser. Display type (`display-title`, smaller ceiling for si/ta) with a 2px rule above each section; hero name at up to
8rem with oversized stat numbers; projects as chapters (name large, full-width cover, three columns of facts);
skills as large typographic rows; the about motto as a violet pull line; a flat lilac block behind the portrait.
Nothing is left in the old style: the muted accent tokens, `.text-gradient`, `.bg-dots`, `Reveal`, the `eyebrow` prop and the
`accent` data fields were all removed in phase 4.

Checked in the built-in browser only: en/si/ta, light and dark at 1440; 390 px overflow test (en/si/ta) passes.
All of these were checked in phase 5 (below).

**Palette and logo change (owner, 2026-12-19):** purple replaced by **blue and black**: lead blue oklch(0.5 0.22 260) in
light, bright blue oklch(0.72 0.16 255) in dark and inside `.tone-deep` (near-black band, oklch 0.15 / 0.19 in dark mode).
The "II" square is replaced by a text **wordmark** ("Induwara Ihalavithana" + blue dot; first name only below 640 px).
`src/app/favicon.ico` and `apple-icon.png` redrawn (white "I" + blue dot on black); the old files are in the session
scratchpad only. The CV and OG/Twitter images (`opengraph-image.png`) may still show the old purple look: check in phase 5.
Dev-server note: after a token edit the served CSS was stale once; touching `globals.css` rebuilt it.

**Phase 3 done (2026-12-19, uncommitted):** case-study and lab detail pages (`case-study-page.tsx`) now use a near-black
hero band (name, summary, buttons, cover), thick-ruled blocks, neutral cards with the blue lead, and a "next" block in the
dark band; no accent colours or `Reveal`. New trilingual 404: `src/components/not-found-view.tsx`, used by
`src/app/[lang]/not-found.tsx` (an unknown project or lab) and `src/app/global-not-found.tsx` (any other address;
needs `experimental.globalNotFound` in `next.config.ts`, experimental in this Next version). Fonts moved to
`src/app/fonts.ts`. The 404 si/ta wording is new and not yet proofread by the owner. Checked: SmartAgri page in light
mode at 1440, both 404s (status 404), 390 px overflow test on six pages in en/si/ta.
Not checked: dark theme and 768-1920 px on the detail pages, real Chrome. `accent` in `data/projects.ts` and
`case-studies.ts` is now unused by the pages; remove it with the muted accent tokens after phase 4.

## Phase 4 done (2026-12-19, uncommitted): the study guide

Guide page header is a `.tone-deep` band: `display-title` h1, large stat numbers, emoji tiles, tracks as ruled rows. Below it:
deck grid (`SectionHeading`, one ruled heading per track, flat bordered cards: emoji tile, big blue number, hover border
only), role paths and practice (neutral cards, blue lead, the interview card is a `.tone-deep` card). Deck player: slide
card with a 4px blue top edge, no blobs or dots, `rounded-md` controls, `text-primary-foreground` on blue (white failed
contrast on the bright dark-mode blue). Decks are told apart by emoji, number and name; `deckStyle` now maps all five deck
colours to the one blue (the `DeckColor` field stays in `data/guide`, untouched), `trackColor` is gone. Charts and
diagrams use blue, foreground and muted greys (Big-O curves, overfit, clusters, confusion matrix are told apart by label,
shade or position). Quiz: right = blue + check icon, wrong = `destructive` red + X icon + the words "Correct!/Not quite"
(red kept only as a functional state; say if you want it removed). Phone grids in `slides.tsx` use
`grid-cols-[minmax(0,1fr)]`.

Cleanup done with it: deleted `reveal.tsx`, the `--agri/--share/--conf/--spark` tokens, `.text-gradient`, `.bg-dots`, the
`eyebrow` prop of `SectionHeading`, and the `accent` field and `Accent` type in `data/projects.ts` / `case-studies.ts`.
The guide dictionary keys `ui.eyebrow`, `paths.eyebrow`, `practice.eyebrow` are now unused but left in en/si/ta (si/ta text
was to stay unchanged); remove them in all three languages together with `types.ts` if wanted.

Checked in the built-in browser (not real Chrome): lint, typecheck and 1240 tests pass. Guide page at 1440 in en (dark),
ta (dark) and the deck page/Big-O slide (light), quiz slide with right and wrong answers (dark); guide page at 390 in
en/si/ta, light and dark: no element past the viewport. A same-origin 390 px iframe stepped through **every slide of all 31
decks in en, si and ta** (about 1,540 slides): no sideways overflow and no element outside the slide. The check can fail: it flagged
real positions along the way (two React slides whose tree nodes sit 9 px inside the card edge, judged fine by eye). The si/ta text and the quiz answer logic were not touched.
Not checked: 768 / 1024 / 1536 / 1745 / 1920 px, reduced motion, light mode of si/ta at 1440, dark Big-O charts one by one,
real Chrome, axe (phase 5). Known and left: the foundations track has 10 decks, so its last row at 3 columns holds one
card; dev console shows Next's "params accessed outside Suspense" insight on `/guide/[deck]` (route code unchanged; check
it on a production build in phase 5).

## Phase 5 done (2026-12-19, uncommitted): full check in real Chrome

Run on a production build (`next build` + `next start -p 3100`), real Chrome via Claude in Chrome, same-origin iframes
(window width verified equal to `innerWidth` on every run, theme verified from the `dark` class).
- **Size sweep:** 252 loads = en/si/ta x light/dark x 390/768/1024/1280/1536/1745/1920 x home, guide, deck, SmartAgri
  case study, lab page, 404. Each scrolled to the bottom; no sideways scroll and no element past the viewport (elements
  inside scroll containers excluded). The 404 has no `dark` class by design: its body is always the near-black band.
- **axe (4.14, wcag2a/aa, 21a/aa, best-practice):** 72 runs (same pages, en/si/ta, light/dark, 390 and 1280). First run
  found 6 problems, all fixed: contrast of the guide-teaser stat labels (`text-primary-foreground/80` on blue, now full),
  language button name missing its visible text (now "Language: English"), deck player previous / next / all-decks
  buttons without names at 390 (aria-labels), research poster link name, heading order in research (h4 before h3).
  Re-run: 0 violations.
- **Console on `/guide/programming`, production build:** no messages. The dev-only "params outside Suspense" insight is gone.
- **Language switch** (home, light theme, scrolled to 1800): theme and scroll kept, `lang` and URL change.
- **Reduced motion:** checked in code, not emulated: `FadeIn` uses `motion-reduce:animate-none`, `.name-settle` is off
  under the media query, the guide components use `useReducedMotion`.
- `npm run lint`, `typecheck`, `test` (1240): pass.

**Fixed in this phase (owner feedback while it ran):**
- Side space: `container-page` max width 90rem -> 120rem, side padding 5rem -> 3rem (xl) / 4rem (2xl); the old value left
  room for the removed side rails. Hero portrait grows to `max-w-md` at 2xl.
- Light mode is no longer pure white: page `oklch(0.94 0.014 85)`, cards `0.972 0.01 85`, muted, secondary, border and
  input tinted the same cream. axe contrast passes with it.
- `opengraph-image.png` and `twitter-image.png` (both identical) redrawn: near-black, blue rule and name, square portrait.
  They were purple with rainbow pills. Source HTML was in the session scratchpad only (1200x630, rendered by headless Chrome).
- The CV (`cv/cv.html`) is navy and blue already, no purple; left as is. PDF pages were not rendered (no pdftoppm here).

**Not done / open**
- **Lighthouse not run** (not installed; the owner installs tools). Run it from Chrome DevTools or `npx lighthouse` on the
  production build.
- 125% / 150% Windows scaling not checked.
- **Profile photo is soft:** `public/images/induwara.webp` is 640x640 and 16 KB (heavily compressed); the hero now uses
  `quality={90}` but cannot add detail. Needs the original photo from the owner, exported at 1600 px or more.
- The one-card last row of the foundations track (10 decks at 3 columns) is still there.
- si/ta 404 wording still needs the owner's proofread; the owner has not yet looked at the guide or the new colours.
- Not checked per page by eye: every deck/lab page top to bottom in si/ta at every width (only overflow and axe).

## Design options (2026-12-19, owner dislikes the current redesign: look/mood, layout, too static)

Three standalone animated mock pages with real content in `design-options/` (not part of the site build; delete after the
choice). Served with `python -m http.server 3200` from that folder: `a-aurora.html` (cream + moving colour blobs, morphing
portrait, typing line, magnetic buttons, snap-scroll project rail), `b-console.html` (near-black developer console, pointer-reactive
particle network, tabbed project window, Ctrl+K command palette), `c-bento.html` (blue/lime bento tiles that tilt, marquee, counters,
light/dark pill). Owner chose **A (Aurora)**, which now has a light/dark toggle (follows system, remembers choice);  then rebuild the site in that direction as phase 6, replacing the editorial
layout. Not yet tested at 390 px, in si/ta, or with axe.

## Phase 6 plan: rebuild the site in design A "Aurora" (written 2026-12-19, nothing built yet)

**Why:** owner dislikes the bold-editorial look (mood, layout, too static) and chose mock `design-options/a-aurora.html`
(light + dark). This replaces the editorial direction below; the "Direction" and "Colour" sections further down are
superseded. Rechecked on 2026-12-19 against the code: 3,700 lines in components, 205 in `globals.css`, `tone-deep` /
`display-title` / `name-settle` utilities, `FadeIn` (CSS only), `motion` library already used in the guide.

**What A is (from the mock):** cream page (dark: deep navy-black); three soft blurred colour blobs drifting behind
everything; floating pill nav with the theme button inside; huge tight-tracked name whose letters lift on hover; typed
role line; morphing portrait with three floating project chips that drift against the pointer; pointer glow; magnetic
buttons; frosted stat cards with counters; projects as a snap-scrolling rail of white cards (lift, tilt, image zoom);
skills as pills that pop on hover; scroll reveals; one big closing line.

**Decisions to confirm with the owner before 6a (one question at a time):**
1. Blue stays the lead colour (`#2457ff` light, `#6f9bff` dark). The blobs add sky, mint and sand: this bends the
   "one colour family" rule, but only as soft decoration behind the content. Cards and text stay blue/neutral. OK?
2. Typed role line: Sinhala and Tamil cannot be typed letter by letter without breaking joined letters. Use a rotating
   phrase with a fade/slide in si/ta (and typing only in en), or fade everywhere?
3. Photo: need the original file (1600 px or more). Until then the hero uses the 640 px file and looks soft.
4. The three role phrases and the chip texts need si/ta wording, to be proofread by the owner (glossary in LESSONS section 10).

**Sub-phases (a new session each; owner looks at real pages after 6a before going on):**
- **6a Foundations and first screen:** tokens in `globals.css` (cream/dark palette, blob colours, radius, shadows,
  easing tokens); remove `tone-deep`, `display-title` rule bands and `name-settle`; `AuroraBackground` (CSS-only fixed
  blobs, pointer-events none, paused when the tab is hidden); `PointerGlow` and `Magnetic` client components (off for
  touch, `prefers-reduced-motion`, and `hover: none`); floating pill header with language switcher, GitHub, theme toggle
  and a mobile menu (measure the widest Tamil nav before choosing the breakpoint); hero (letter hover, role line,
  morphing portrait, chips, buttons 44 px high, stat cards with counters that render their final number in the HTML and
  only animate on the client); `Reveal`-style scroll animation as a small CSS + IntersectionObserver helper that leaves
  content visible without JavaScript. Footer in the same style.
- **6b Home sections:** projects rail (snap scroll, prev/next buttons, keyboard focus, arrow keys, a visible peek of the
  next card, no sideways page scroll), labs, skills pills, research, guide teaser, about, contact. Update
  `project-card.test.tsx` honestly. A phone shows the rail as a swipe row.
- **6c Detail pages and 404:** `case-study-page.tsx`, lab pages, `not-found-view.tsx`, `global-not-found.tsx` get the same
  background, pill header and cards; page transitions with the View Transitions API only if it works in this Next version
  (read `node_modules/next/dist/docs` first), else a short CSS fade.
- **6d Study guide:** `/guide` header, deck grid, role paths and the deck player move to the new tokens; deck player and
  slides keep their own calm motion (31 decks, about 1,540 slides: do not add heavy effects there). Fix the one-card last
  row of the foundations track.
- **6e Check:** repeat the whole phase 5 matrix (sizes 390-1920, en/si/ta, light/dark, axe, console on a production
  build, reduced motion with a real emulation, language switch keeps theme and scroll, Lighthouse, Windows 125/150%),
  `opengraph-image.png`/`twitter-image.png` redrawn in the new look, CV unchanged unless the name or links change, portfolio
  and CV notes updated, owner sign-off.

**Motion rules (replace the old "one load moment" rule):**
- Only `transform` and `opacity` animate; blobs use `will-change: transform` and a long duration; no layout-shifting animation (CLS).
- Everything respects `prefers-reduced-motion` (no blobs moving, no tilt, no magnet, no typing, no counters: final values at once).
- Hover effects only under `@media (hover: hover)`; no effect hides content or needs a pointer to read it.
- Focus styles stay visible; controls never move while the pointer is on them enough to miss a click (magnet limited to 8 px).
- No inline `style=` for values (strict CSP lesson): use classes and CSS variables set by classes. Work on `ad-`-free class names.
- Check si/ta fonts in the big name area and the pill nav at every width.

**Risks:** the fixed blur layer costs paint time on weak phones (measure; reduce blob count or blur under 640 px); big
tracking-tight display type with Sinhala/Tamil needs its own size ceiling (keep the `html:lang(si/ta)` override idea);
dictionaries change in en, si and ta together (`dictionaries.test.ts`); the mock was tested in headless Chrome only.

**Cleanup at the end of phase 6:** delete `design-options/` (and stop `python -m http.server 3200`); remove unused dictionary
keys (`ui.eyebrow`, `paths.eyebrow`, `practice.eyebrow`) in all three languages and `types.ts`.

## Phase 6a done (2026-12-19, uncommitted): Aurora foundations and hero

Owner answers: blobs may add sky/mint/sand (blue stays the lead); role line types in English, fades between phrases in si/ta.
- Tokens in `globals.css`: light cream kept; dark is now navy-black (`oklch(0.14 0.03 265)` page, `0.2` cards); blob colours
  `--blob-a/b/c` and `--blob-opacity` per theme. Motion layer: `.aurora`, `.pointer-glow`, `reveal` utility (CSS view-timeline,
  content visible without JS, off under reduced motion), `.letter`, `.morph`, `.bob`, `.drift`, `.phrase-in`, `.caret`.
  `name-settle` removed. `.tone-deep` stays for the sections not yet rebuilt (labs, contact, guide bands, case-study hero).
- New components: `aurora-background`, `pointer-effects` (glow + `--mx/--my` parallax, mouse only), `magnetic` (max 8 px),
  `count-up` (final number in the HTML, counts once in view), `role-line` (reserves the tallest phrase height, so no layout shift).
- Header is a floating pill (`site-header.tsx`): wordmark "Induwara.", links from xl, language, GitHub, theme, menu below xl;
  takes no height, so pages leave about 5rem at the top (guide header, case-study hero, deck page, hero adjusted).
  Footer lost `tone-deep`. Deck player sticky bar moved to `top-[4.75rem]`.
- Hero (`hero.tsx`): split-letter name (h1 keeps one `aria-label`), blue role, rotating phrases, pill buttons with magnet,
  morphing portrait with three project chips, four frosted stat cards. GitHub icon dropped from the hero (it is in the header)
  so the Tamil buttons fit on one row at 1280. Dictionary: `hero.tagline` replaced by `hero.phrases` (3 items) in en/si/ta;
  **the si/ta phrases are new and need the owner's proofread.**
- Checked on a production build in the built-in browser (Claude in Chrome was disconnected): 168 loads (home, guide, deck,
  project x en/si/ta x light/dark x 7 widths): no real overflow (the only elements past the edge are the fixed blurred blobs);
  axe contrast 0 violations once animations finished (earlier hits were mid-fade); si and ta header at 1280 seen in a screenshot.
  Lint, typecheck, 1240 tests pass.
- Not done / next: real Chrome pass (extension was offline), reduced-motion emulation, 125/150% scaling, Lighthouse, the
  portrait still the soft 640 px file. Sections below the hero are still the editorial ones (6b).

## Phase 6b done (2026-12-19, uncommitted): home sections in the Aurora style

- `--radius` raised to 1rem (every `rounded-md/lg/xl` gets softer site-wide); `display-title` now weight 800, tracking -0.04em;
  `SectionHeading` lost its thick rule and uses `reveal`.
- Projects: `ProjectCard` is now a rounded card (cover on top with zoom on hover, lift and shadow, facts, stats strip, chips, pill
  buttons) inside the new `ScrollRail` (`scroll-rail.tsx`: snap scroll, focusable region so arrow keys scroll it, arrow buttons only when
  the row overflows, `scroll-px-*` so the first card lines up with the page edge). Rail buttons reuse `dict.research.previousSlide/nextSlide`.
- Skills: one rounded card per group in two CSS columns (cards size to their content, no stretched empty card), tools as pills that
  pop and tilt on hover. Labs and contact lost `tone-deep`; the contact title is huge and the buttons are glass pills. Guide teaser is a
  rounded blue card on the page. About: rounded glass cards, bigger motto. Research is unchanged apart from the new radius.
- Checked on a production build in the built-in browser: home x en/si/ta x light/dark x 390-1920 (42 loads, scrolled to the bottom
  first): no overflow, axe 0 violations at 390 and 1280. Seen by eye: projects rail, skills, guide teaser and contact (en, light, 1024 px).
  Lint, typecheck, 1240 tests pass.
- Not checked: si/ta by eye in the new sections, 768/1536/1920 by eye, rail arrow buttons and keyboard in real Chrome, labs and research
  look (only re-radiused), real Chrome (extension was offline).
- (Resolved in 6d: `.tone-deep` is gone.) It was used by `guide/page.tsx`, `case-study-page.tsx` (hero and next block), `practice.tsx`, `not-found*`: 6c and 6d.

## Phase 6c done (2026-12-19, uncommitted): case-study, lab and 404 pages in the Aurora style

- `case-study-page.tsx` (projects and labs): no `.tone-deep` band; the page sits on the cream/navy aurora. Back link is a glass pill, title
  is extrabold tight, buttons are pills, cover is a rounded-[2rem] image with a blue glow shadow. Blocks use `reveal`, an icon tile
  and an extrabold heading (the thick rule is gone). Problem, solution, tools and challenge items are rounded glass cards
  (`bg-card/70 backdrop-blur-md`); screenshots lift on hover (hover devices only); the "next" block is a solid blue rounded card
  whose arrow slides on hover (hover devices only).
- 404: `not-found-view.tsx` is a huge blue 404 plus three glass language cards with pill buttons. `[lang]/not-found.tsx` just renders it
  (the layout supplies the background). `global-not-found.tsx` now has `ThemeProvider`, `AuroraBackground`, fonts and `suppressHydrationWarning` itself.
- Nothing in the three files uses `.tone-deep`, inline `style=` or `ad-` names.
- **`.tone-deep` rule is still in `globals.css` on purpose:** `guide/page.tsx` and `guide/practice.tsx` still use it (6d). Remove it then.
- Checked on a production build in real Chrome (Claude in Chrome, same-origin iframes, width verified = `innerWidth`): 168 loads = en/si/ta x
  light/dark x 390/768/1024/1280/1536/1745/1920 x SmartAgri page, lab page, unknown-project 404 (`/[lang]`), global 404; each scrolled to the bottom,
  no element past the viewport (scroll containers excluded), no sideways scroll; axe 4.14 (wcag2a/aa, 21a/aa, best-practice) at 390 and 1280
  after animations settled: 0 violations. Both checks were seen to fail on a deliberately broken element. Seen by eye: SmartAgri (en, light),
  global 404 (light), lab page (si, dark). Lint, typecheck, 1240 tests pass.
- Not checked: reduced motion by emulation, 125/150% scaling, Lighthouse, a by-eye pass of every page at every width, dark 404 by eye,
  View Transitions (skipped: no page transition added). The lab pages' own demo panels stay light inside the dark page (their own components, axe passes).
- Open for the owner: proofread the si/ta 404 wording and `hero.phrases`; supply the original portrait (1600 px or larger); `design-options/` is deleted at the end of phase 6 (6e).

## Phase 6d done (2026-12-19, uncommitted): study guide in the Aurora style

- `/guide` header: no band; glass back pill, pill buttons, three glass stat cards with blue numbers, emoji tiles, tracks in one glass card.
  Deck grid: glass rounded cards that lift on hover (hover devices only), bold track headings. **One-card last row fixed:** the grid is now a
  centred wrapping flex (`basis` per breakpoint: 1 / 2 / 3 / 4 columns), so incomplete last rows (10, 8, 5 decks) sit centred. Role paths and
  practice lost their bordered bands; cards are `rounded-[2rem]` glass with `reveal`; the interview card is a solid blue card (sticky on lg);
  resource tiles have a border and the odd last one spans two columns. Deck player: slide card is a rounded glass card, controls are pills.
  Slides and visuals untouched (calm motion kept).
- **`.tone-deep` removed from `globals.css`;** nothing uses it any more.
- Checked on a production build in real Chrome (same-origin iframes, width = `innerWidth`): first run 7 widths (390-1920) x en/si/ta x light/dark x
  `/guide` and a deck page; second run (after the practice tweak) 390/768/1280/1920. No sideways scroll, no element past the viewport, axe 0
  violations at 390 and 1280 except one run (ta, dark, 1280: contrast on the first role card, 35 nodes) that did not repeat in 4 re-runs or in a
  settled single check: judged a mid-animation frame (blobs and `reveal` move), not fixed. Seen by eye: guide top, deck grid with centred last
  row, practice and interview card, deck cover (dark). Lint, typecheck, 1240 tests pass.
- Not checked: slides inside decks after the container change (only the cover; the slide markup is untouched), reduced-motion emulation,
  si/ta by eye, 125/150% scaling, Lighthouse. `FadeIn` still sets `animation-delay` through an inline `style` (older code, only the guide header uses a delay).

## Phase 6e done (2026-12-20, uncommitted): final check and cleanup

- **Cleanup:** the unused guide keys `ui.eyebrow`, `paths.eyebrow`, `practice.eyebrow` are removed from en, si, ta and `types.ts`.
  `opengraph-image.png` and `twitter-image.png` (identical, 1200x630) redrawn in the Aurora look: cream, soft blue/mint/sand blobs, name at
  104 px, blue role line, project names, morphing portrait with a white ring. Source HTML was in the session scratchpad only; the old purple-free
  editorial images are in the scratchpad (`old-og.png`) only. The portrait in them is the soft 640 px file.
- **Matrix on a production build, real Chrome (same-origin iframes, width = `innerWidth`, theme from the `dark` class):** 252 loads = en/si/ta x
  light/dark x 390/768/1024/1280/1536/1745/1920 x home, guide, deck, SmartAgri page, lab page, unknown-project 404. Each scrolled to the bottom:
  no sideways scroll, no element past the viewport, no runtime error events. axe 4.14 (wcag2a/aa, 21a/aa, best-practice) at 390 and 1280, 72 runs
  after animations settled: 0 violations. Console of the main tab: no messages. Lint, typecheck, 1240 tests pass; `next build` passes.
- **Language switch** (home, dark, scrolled to 2232, real clicks): en -> si, ta -> en: theme and scroll position kept, `lang` and URL change.
  (One earlier reading showed 0 after a switch; it came from a `find` call between the measurements, and a clean repeat kept the position.)
- Not run: reduced-motion emulation (no tool for it here; checked in code only), Lighthouse (not installed), Windows 125/150% scaling,
  a by-eye pass of every page at every width in si/ta, the guide's 1,540 slides again (their markup was not changed in phase 6).
- **Open for the owner:** proofread si/ta 404 wording and `hero.phrases`; supply the original portrait (1600 px or larger; then re-render the share
  images); run Lighthouse and the 125/150% scaling check; decide on committing phases 1-6e; `design-options/` deleted 2026-12-20.

## After launch (2026-12-20): live sweep and follow-up checks

Phases 1-6e are merged (PR #28) and live. State of the open items from 6e:

- **Live-site sweep (owner's run, on https://induwara-ihalavithana.vercel.app):** 252 loads in en/si/ta, light and dark, 390-1920 px, axe 0 violations;
  no problems found. (Recorded from the owner's report; not re-run in this session.)
- **si/ta wording: approved as is by the owner.** `hero.phrases` and the 404 page (`not-found-view.tsx`) stay unchanged.
  "full-stack" stays in Latin letters in both languages, as in the role line and stats.
- **Reduced motion (emulated `prefers-reduced-motion` through DevTools, production build, headless Chrome 159, 1280 px, en/si/ta light and en dark,
  each run against a normal-motion control):** blobs, portrait morph, bobbing chips, caret, scroll reveal, role-line typing and phrase swap, mouse
  glow and parallax, magnetic button and counters were all off; all were on in the control. One gap found and fixed (PR #29): the two `animate-pulse`
  status dots in `research.tsx` ignored reduced motion. There is no tilt effect in the code. Not run in the browser: the guide's framer-motion
  slides and deck slide transition (code only).
- **Lighthouse 13.9.1 (production build on localhost, mobile and desktop, /en /si /ta and the SmartAgri page):** accessibility 97-100, SEO 100, best
  practices 81 (the only failure is "uses HTTPS", an artefact of testing on `http://localhost`). Desktop performance 97-100; mobile 69-92 under
  simulated slow 4G and 4x CPU (/si is lowest at 69). Measured steps are quick (TTFB 50-75 ms, LCP element renders about 0.4-0.5 s later); the
  weak point is JavaScript (about 184 KiB unused, 77 KiB unminified, 63 KiB legacy; main-thread work 2.8-3.6 s under throttle). No single
  defect found. One real a11y fix (PR #30): the 8 px carousel dots failed `target-size`; each is now a 24 px button around the same dot
  (accessibility 100 afterwards). Not run: Lighthouse on the live Vercel URL, and the `/guide` pages.
- **125% and 150% scaling (emulated devicePixelRatio 1.25 / 1.5 on a production build, headless Chrome):** 125% at 1536, 1229, 1093, 2048 px and
  150% at 1280, 1024, 911, 1707 px, each in en/si/ta, light and dark, on home, `/guide`, a deck, SmartAgri, a lab page and a 404: 288 loads, each
  scrolled to the bottom; right width and ratio, no sideways scroll, no element past the viewport (scroll containers and the decorative aurora
  layer excluded). The check was seen to fail on a deliberately wide element. Seen by eye: si home at 150%, ta home at 911 px dark, SmartAgri at
  1093 px. Open: a heading showed faintly through the floating header pill in a 911 px headless screenshot (headless may not draw the backdrop
  blur; look in the owner's own Chrome). Not run: axe at these scales, the guide's other decks. This was emulation, not the Windows display setting.
- **Portrait:** unchanged (`public/images/induwara.webp`, 640 px). If a 1600 px or larger original arrives, replace it and re-render
  `opengraph-image.png` and `twitter-image.png`.
- **Open for the owner:** supply the portrait original (optional); glance at the header pill over scrolled text at about 911 px in real Chrome;
  decide whether to trim mobile JavaScript (a separate, larger piece of work).

## JS trim check and security pass (2026-12-20)

- **JS trim: stopped, no code change.** Lighthouse 13.9.1 mobile, production build, median of 3. The Kaspersky antivirus on the owner's PC injects a
  210 KB script into localhost pages; it caused 137 of the 183 KiB "unused JS" and all of the "unminified JS" finding. Blocked
  (`blockedUrlPatterns: ["*kaspersky*"]`), scores are /en 94 (was 83), /si 73 (67), /ta 74 (67), and unused JS is 49 KiB. That 49 KiB is framework code
  (React DOM, Next client); the site's own client chunks are about 10-17 KB each. `motion` is already only in `components/guide`. Lazy-loading
  below-the-fold parts would save a few KB, less than the run-to-run variance. The si/ta gap is the LCP element: the hero name's animated letter
  spans (one /si run gave LCP 2.6 s, others about 6 s). Changing that touches the look, so it was not done. Future Lighthouse runs on this PC need the
  block pattern, or a clean machine.
- **Security pass:** `npm audit` 0 vulnerabilities (with and without dev); no secrets in tracked files; `cv/private/` is git-ignored and not in `public/`;
  no `dangerouslySetInnerHTML`/`eval`; every `_blank` link has `rel="noreferrer"`; about 39 external URLs checked, none broken (LinkedIn answers 999,
  its bot block). The live site sent only HSTS. `next.config.ts` now also sends `X-Content-Type-Options`, `X-Frame-Options: DENY`, `Referrer-Policy`,
  `Permissions-Policy` and `Cross-Origin-Opener-Policy`, and drops `X-Powered-By`; seen on `/en`, `/si`, `/guide`, a project page and the CV PDF of a
  production build, pages still prerendered.
- **Not done:** a Content-Security-Policy (a nonce-based one forces dynamic rendering and loses the static pages; a hash-based one is a larger piece);
  Firefox and Safari; live headers after deploy.

## Earlier analysis and the superseded editorial direction (kept for history)

### Why the first site read as generated

Found in the code on 2026-12-19:

- Animated rainbow `text-gradient` on the name, gradient photo frame, gradient scroll bar.
- Bouncing tech chips on the portrait; `blur-3xl` colour blobs (hero, guide teaser); `bg-dots`; three-colour fixed body glow.
- Purple-pink-orange gradient contact panel.
- Five accent hues (`primary`, `agri`, `share`, `conf`, `spark`). Breaks the owner's rule: one colour family from the logo.
- One `rounded-3xl` split card reused for projects, labs and research; an uppercase mono eyebrow above every heading; "Hi, I'm".
- Tiny default shadcn buttons (h-8/h-9); fade-up reveal on every section; hover-lift on every card.

## Direction

**Idea:** a calm, precise engineering portfolio. The colour comes from the work (project covers), not from the UI. The
one memorable moment is the hero name in a variable-width display face, which settles into place once on load.

**Colour (one family, from the violet "II" logo)**

| Token | Light (warm stone) | Dark (true ink) |
| --- | --- | --- |
| Page | #F5F3F0 | #0D0C12 |
| Surface | #FFFFFF | #16141D |
| Text | #1B1826 | #ECEAF4 |
| Muted text | #625E70 | #A19DB2 |
| Lead | #4B35C9 (deep violet) | #A99BFF (soft violet) |
| Line | #DDD9E3 | #2A2735 |

The agri / share / conf / spark accents go away. A project gets its colour only from its cover image.

**Type:** Bricolage Grotesque (display, variable width) + Geist (body) + Geist Mono for code and numbers only.
Sinhala and Tamil keep Noto Sans (body) and a bold Noto Sans in headings; the existing 1.4 line height and
letter-spacing reset stay. No all-caps eyebrows, no "01 / 02" numbering (the sections are not a sequence).

**Layout:** left-aligned, one page-width token, a 12-column grid. Projects become full-width rows with the cover
large and the facts in a narrow column. Labs and research use a different, quieter layout so no section repeats
another. Side rails and the dot navigation go; the header carries navigation. Buttons grow to 40-44 px.

**Motion:** one load moment in the hero. Reveals on scroll only where they help; everything respects reduced motion.

## Phases (one new session each)

1. **Foundations and first screen:** tokens, fonts, header, footer, theme and language switches, hero. Owner looks at
   the real page in both themes before going on.
2. **Home sections:** projects, labs, skills, research, guide teaser, about, contact. Removes per-project accents from
   `project-card`, `skills`, `research`, `labs`, `guide-teaser`.
3. **Detail pages:** case studies, lab pages, 404 (`case-study-page` uses `a.text` / `a.top`).
4. **Guide:** `/guide`, deck grid, deck player, role paths (31 decks; styles in `components/guide`).
5. **Full check in real Chrome:** en/si/ta, light/dark, 390 / 768 / 1024 / 1280 / 1536 / 1745 / 1920 px, reduced
   motion, language switch keeps theme and scroll, Lighthouse, axe.

## Rules to keep

- Dictionary keys change in en, si and ta together (`dictionaries.test.ts`); remove unused keys such as `hero.greeting`.
- Update `project-card.test.tsx` honestly if markup changes.
- Read `node_modules/next/dist/docs` before touching `next/font`, metadata or the `"use cache"` footer.
- Measure the header breakpoint with Tamil. Keep `min-w-0` and `break-words` on grids.
- `prettier --print-width 120`; no `ad-` class names; no commit or push without a yes.
- CV and portfolio stay in step: the CV needs no change for a visual redesign, but check the PDF still matches the site name and links.
