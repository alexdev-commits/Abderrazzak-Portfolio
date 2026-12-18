# Abderrazzak-portfolio

Pixel-perfect Next.js clone of [AbderrazzakElkhatabi.com](https://abderrazzak-portfolio.vercel.app/), including the `/archive` page and the Tardis "time travel" dialog.

Built with Next.js 15 (App Router), React 19, TypeScript, Tailwind CSS (live compiled stylesheet), Framer Motion, and Radix Dialog.

## Run

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Build and serve

```bash
npm run build
npm run start
```

## Routes

- `/` — main portfolio page (sidebar, about, experience, projects, writing, footer, Tardis dialog).
- `/archive` — all 46 projects in a responsive table.
- `/resume.pdf` — résumé linked from the Experience section.

## Structure

- `src/app/layout.tsx` — fonts preload, metadata, favicons, viewport.
- `src/app/globals.css` — live compiled CSS (font URLs rewritten to `/fonts/`).
- `src/app/page.tsx` — main page wrapper (`Spotlight` + `HomePage`).
- `src/app/archive/page.tsx` — archive page.
- `src/components/Spotlight.tsx` — cursor-following radial spotlight and page shell.
- `src/components/HomePage.tsx` — entrance animation orchestration, media-query detection, scroll spy.
- `src/components/Sidebar.tsx` — sticky header, nav, social links.
- `src/components/About.tsx`, `Experience.tsx`, `Projects.tsx`, `Writing.tsx`, `Footer.tsx` — page sections.
- `src/components/Tardis.tsx` — Radix dialog with portal overlay and previous site versions.
- `src/components/Icons.tsx`, `Link.tsx`, `Tag.tsx`, `CardOverlay.tsx`, `motion.ts` — shared primitives.
- `src/data/portfolio.ts` — profile, nav, experience, project, writing, and old-site data.
- `src/data/archive.ts` — 46 archive rows.
- `public/` — images, favicons, font files, `resume.pdf`, `og.png`.

## Research and specs

- `docs/research/PAGE_TOPOLOGY.md` — route and DOM structure map.
- `docs/research/BEHAVIORS.md` — animation, scroll spy, hover, dialog, and archive behavior notes.
- `docs/research/components/` — per-component specs.
- `docs/QA.md` — live side-by-side review results and screenshot index.
- `docs/design-references/` — live and clone screenshots plus diff images.
- `scripts/qa-shots.mjs`, `scripts/qa-interactions.mjs`, `scripts/compare-images.mjs` — repeatable Playwright QA.

QA expects the production server on `http://localhost:3000` and a network connection for the live reference captures.
