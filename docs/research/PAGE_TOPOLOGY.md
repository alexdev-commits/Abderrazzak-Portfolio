# Page Topology — AbderrazzakElkhatabi.com

Source of truth: saved SSR HTML, compiled CSS, and JS chunks under `docs/research/`, plus live captures in `docs/design-references/`.

## Routes

| Route | Source | Rendering | Notes |
| --- | --- | --- | --- |
| `/` | `src/app/page.tsx` | Static | `Spotlight` wrapper + client `HomePage` |
| `/archive` | `src/app/archive/page.tsx` | Static | Full project table, no Tardis dialog, no scroll spy |
| `/resume.pdf` | `public/resume.pdf` | Static file | Opened by the résumé link |

## Global chrome (`src/app/layout.tsx`)

- `<html lang="en" class="scroll-smooth">`
- `<body class="bg-slate-900 leading-relaxed text-slate-400 antialiased selection:bg-teal-300 selection:text-teal-900">`
- Metadata: title template `%s | Abderrazzak Elkhatabi`, default `Abderrazzak Elkhatabi`, description, Open Graph, Twitter card, favicons, webmanifest, theme color `#0f172a`, `msapplication-TileColor`, Google site verification.
- Font preloads for the nine Inter `woff2` files stored in `public/fonts/` (paths rewritten from `/_next/static/media/` because Next.js rejects a `public/_next` folder).
- `globals.css` is the live compiled Tailwind/custom stylesheet copied from `docs/research/live.css`.

## Shared shell (`src/components/Spotlight.tsx`)

```
div.__variable_20b187.group/spotlight.relative        (mousemove listener)
├─ div.pointer-events-none.fixed.inset-0.z-30.transition.duration-300.lg:absolute   (radial spotlight)
└─ div.mx-auto.min-h-screen.max-w-screen-xl.px-6.py-12.font-sans...
   ├─ a[href="#content"] "Skip to Content"
   └─ children
```

- Desktop (`window.innerWidth >= 1024`): spotlight gradient follows cursor, 600px circle, `rgba(29, 78, 216, 0.15)`, transparent at 80%.
- Mobile: gradient stays at `0px 0px`.

## `/` main page layout

```
Spotlight
└─ HomePage (client)
   └─ div.lg:flex.lg:justify-between.lg:gap-4            (fades in after mount/device detection)
      ├─ Sidebar (header.lg:sticky.lg:top-0.lg:max-h-screen.lg:w-[48%]...)
      │  ├─ h1 "Abderrazzak Elkhatabi" (Link → /)
      │  ├─ h2 "Frontend Engineer"
      │  ├─ p tagline
      │  ├─ nav.nav (hidden below lg)
      │  │  └─ ul → About (#about, initial .active), Experience, Projects
      │  └─ ul socials (GitHub, LinkedIn, CodePen, Instagram, Goodreads)
      ├─ main#content.pt-24.lg:w-[52%].lg:py-24
      │  ├─ section#about[aria-label="About me"]
      │  ├─ section#experience[aria-label="Work experience"]
      │  ├─ section#projects[aria-label="Selected projects"]
      │  ├─ section#writing[aria-label="Blog posts"]     (no nav link)
      │  └─ Footer
      └─ Tardis (absolute bottom-0 right-0)
```

Every section starts with a sticky mobile header (`sticky top-0 z-20 -mx-6 mb-4 w-screen bg-slate-900/75 px-6 py-5 backdrop-blur ... lg:sr-only lg:opacity-0`). Each section wrapper uses `mb-16 scroll-mt-16 md:mb-24 lg:mb-36 lg:scroll-mt-24`.

### Section content order

1. **About** — three paragraphs; inline links to Klaviyo and Composer; Korok-seeds hover effect (11 colored letters, 50–300ms stagger, Elma cursor on desktop).
2. **Experience** — six roles (Klaviyo, Upstatement, Apple, Scout Studio, Starry, MullenLowe U.S.), each with date, role, description, optional related links, and tech tags; list hover dims siblings to 50% and shows the slate backdrop; ends with "View Full Résumé" link to `/resume.pdf` in a new tab.
3. **Projects** — four projects (Build a Spotify Connected App, Spotify Profile, Halcyon Theme, AbderrazzakElkhatabi.com v4) with images, optional GitHub star count (client fetch from `api.github.com/repos/bElkhatabi7/<repo>`), Halcyon install link (`100k+ Installs`), tech tags; ends with "View Full Project Archive" internal link to `/archive`.
4. **Writing** — four posts (2026 AI Parade, 2024 a11y, 2020 Algolia, 2019 Headless CMS) with thumbnails and external links.
5. **Footer** — "Loosely designed in Figma..." credit line with external links.

## `/archive` layout

```
Spotlight
└─ div.lg:py-24
   ├─ Link "/" (teal, left arrow) "Abderrazzak Elkhatabi"
   ├─ h1 "All Projects"
   └─ table#content.mt-12.w-full.border-collapse.text-left
      ├─ thead.sticky.top-0.z-10... (Year, Project, Made at, Built with, Link)
      └─ tbody (46 rows; responsive column hiding)
```

- Rows sorted newest first (2023 Emerson Collective → 2015 JetBlue HumanKinda).
- On `sm`/mobile, project names become the first link for rows that have links; multi-link rows hide GitHub in the Project column.
- "Made at" and "Built with" columns are `hidden lg:table-cell`; "Link" is `hidden sm:table-cell`.

## Tardis dialog

Mounted at the bottom-right of the main page only. Radix Dialog portal renders inside the `absolute bottom-0 right-0` container:

- Overlay: `.DialogOverlay.portal.fixed...` with five empty divs in `.portal-inner` (portal swirl).
- Content: `.DialogContent.fixed...` with close button, Star-Wars-skewed title, 2×2 grid of previous versions (v1–v4, links to `https://vN.AbderrazzakElkhatabi.com`), and CodePen credit link.
