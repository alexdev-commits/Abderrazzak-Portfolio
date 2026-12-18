# Component Specs — Home Page Sections

## `HomePage` (`src/components/HomePage.tsx`)

- Owns section refs, reduced-motion flag, desktop media query store, mount flag, scroll-spy effect, and responsive entrance orchestration (see `docs/research/BEHAVIORS.md` §1–3).
- Renders root `lg:flex lg:justify-between lg:gap-4` with `Sidebar`, `main#content.pt-24.lg:w-[52%].lg:py-24`, section wrapper div + `Footer`, and `Tardis` sibling.
- Section list:
  - About — label "About me"
  - Experience — label "Work experience"
  - Projects — label "Selected projects"
  - Writing — label "Blog posts", `hideFromNav: true`

## `Sidebar` (`src/components/Sidebar.tsx`)

- `motion.header.lg:sticky.lg:top-0.lg:flex.lg:max-h-screen.lg:w-[48%].lg:flex-col.lg:justify-between.lg:py-24`.
- Orchestration mode (desktop animated): header gets container variants with `initial="hidden" animate="show"`; all children carry item variants.
- `h1.text-4xl.font-bold.tracking-tight.text-slate-200.sm:text-5xl` → Next `Link` `/` "Abderrazzak Elkhatabi".
- `h2.mt-3.text-lg.font-medium.tracking-tight.text-slate-200.sm:text-xl` → "Frontend Engineer".
- `p.mt-4.max-w-xs.leading-normal` → "I build accessible, pixel-perfect experiences for the web."
- `nav.nav.hidden.lg:block[aria-label="In-page jump links"]` → `ul.mt-16.w-max`; each link `group flex items-center py-3 ` (+ `active` on first); indicator `nav-indicator mr-4 h-px w-8 bg-slate-600 transition-all group-hover:w-16 group-hover:bg-slate-200 group-focus-visible:w-16 group-focus-visible:bg-slate-200 motion-reduce:transition-none`; text `nav-text text-xs font-bold uppercase tracking-widest text-slate-500 group-hover:text-slate-200 group-focus-visible:text-slate-200`.
- Socials: `ul.ml-1.mt-8.flex.items-center[aria-label="Social media"]`, each `li.mr-5.shrink-0.text-xs`; anchor `block` + sr-only name + icon `h-6 w-6` (`h-5 w-5` for twitter-x, unused).
- Social URLs: GitHub `https://github.com/alexdev-commits`, LinkedIn `https://www.linkedin.com/in/developerstack/`, CodePen `https://codepen.io/bElkhatabi7`, Instagram `https://www.instagram.com/adev.end`, Goodreads profile.

## `About` (`src/components/About.tsx`)

- `div` with three `motion.p` (first two `mb-4`), each with item variants.
- Paragraph 1: intro text with apostrophes rendered as `&apos;`.
- Paragraph 2: links to `https://www.klaviyo.com/` and `https://www.klaviyo.com/composer`, class `font-medium text-slate-200`, `aria-label="Klaviyo (opens in a new tab)"` on both.
- Paragraph 3: "Korok seeds" wordplay span:
  - `group/korok inline-flex lg:cursor-[url('/images/koroks/Elma.png'),_pointer] lg:font-medium lg:text-slate-200`
  - `sr-only` "Korok seeds" label + 11 `aria-hidden` character spans.
  - Colors `red-400, orange-400, yellow-400, lime-400, green-400, teal-400, cyan-400, sky-400, blue-400, indigo-400, violet-400` under `group-hover/korok:`.
  - Delays 50/75/100/125/150/175/200/225/250/275/300ms.
  - Space character rendered as non-breaking space.

## `Experience` (`src/components/Experience.tsx`)

- `ol.group/list` with six `motion.li.mb-12` (item variants).
- Row: `div.group.relative.grid.pb-1.transition-all.sm:grid-cols-8.sm:gap-8.md:gap-4.lg:hover:!opacity-100.lg:group-hover/list:opacity-50` containing `CardOverlay`.
- Date `<header>`: `z-10 mb-2 mt-1 text-xs font-semibold uppercase tracking-wide text-slate-500 sm:col-span-2`; `aria-label` replaces `—` with `to` and `Dec` with `December`; displays `YYYY — YYYY/Present` (em dash).
- Right column `div.z-10.sm:col-span-6`:
  - `h3.font-medium.leading-snug.text-slate-200`: first position uses `ExternalLink` with `title="${position} · ${company}"`, `label="${position} at ${company}"`, `fill`; remaining positions are `div.text-slate-500[aria-hidden="true"]`.
  - Description `p.mt-2.text-sm.leading-normal`.
  - Optional related links: `ul.mt-2.flex.flex-wrap[aria-label="Related links"]`, each `li.mr-4` → `a.relative.mt-2.inline-flex.items-center.text-sm.font-medium.text-slate-300` with `link` icon `mr-1 h-3 w-3`.
  - Tech: `ul.mt-2.flex.flex-wrap[aria-label="Technologies used"]`, each `li.mr-1.5.mt-2` → `Tag`.
- Trailing `motion.div.mt-12` (item variants) → `ExternalLink` "View Full Résumé" → `/resume.pdf`, `className="font-semibold text-slate-200"`.
- Data in `src/data/portfolio.ts`: includes all six roles, extra Upstatement positions, Apple/Starry related links, and all tech tags.

## `Projects` (`src/components/Projects.tsx`)

- `ul.group/list` with four `motion.li.mb-12` (item variants).
- Row: `div.group.relative.grid.gap-4.pb-1.transition-all.sm:grid-cols-8.sm:gap-8.md:gap-4.lg:hover:!opacity-100.lg:group-hover/list:opacity-50` + `CardOverlay`.
- Right column `div.z-10.sm:order-2.sm:col-span-6`:
  - `h3` → `ExternalLink` `fill` (no label → `aria-label="${title} (opens in a new tab)"`).
  - `p.mt-2.text-sm.leading-normal`.
  - GitHub star link (when `project.github` and stars loaded): `a.relative.mt-2.inline-flex.items-center.text-sm.font-medium.text-slate-300` with star icon `mr-1 h-3 w-3`, `aria-label="${stars} stars on GitHub (opens in a new tab)"`, formatted with `toLocaleString("en", { useGrouping: true })`.
  - Halcyon download link: same base classes, `aria-label="Over 100,000 installs on Visual Studio Code Marketplace (opens in a new tab)"`, download icon `mr-1 h-4 w-4`, text "100k+ Installs".
  - Tech `ul.mt-2.flex.flex-wrap[aria-label="Technologies used:"]` → `li.mr-1.5.mt-2` → `Tag`.
- Image: `next/image`, `width=200 height=48`, classes `aspect-video object-cover rounded border-2 border-slate-200/10 transition group-hover:border-slate-200/30 sm:order-1 sm:col-span-2 sm:translate-y-1`.
- Images live under `public/images/projects/`: `course-card.png`, `spotify-profile.png`, `halcyon.png`, `v4.png`.
- Trailing `motion.div.mt-12` → `InternalArrowLink` "View Full Project Archive" → `/archive`, `className="font-semibold text-slate-200"`.

## `Writing` (`src/components/Writing.tsx`)

- `ul.group/list` with four `motion.li.mb-12` (item variants).
- Row: `div.group.relative.grid.grid-cols-8.gap-4.transition-all.sm:items-center.sm:gap-8.md:gap-4.lg:hover:!opacity-100.lg:group-hover/list:opacity-50` + `CardOverlay`.
- Image: `next/image` `width=200 height=48`, classes `z-10 col-span-2 aspect-video rounded border-2 border-slate-200/10 object-cover transition group-hover:border-slate-200/30 sm:col-span-2`.
- Text column `div.z-10.col-span-6`: `p.-mt-1.text-sm.font-semibold.leading-6` (year), `h3.-mt-1` → `ExternalLink` `fill`.
- Images under `public/images/writing/`: `ai-parade.png`, `a11y.png`, `algolia-search.jpeg`, `headless.jpeg`.

## `Footer` (`src/components/Footer.tsx`)

- `motion.footer.max-w-md.pb-16.text-sm.text-slate-500.sm:pb-0` (item variants).
- One paragraph with links (class `font-medium text-slate-400`, `target="_blank"`): Figma, Visual Studio Code, Next.js, Tailwind CSS, Vercel, Inter.
- Text: "Loosely designed in Figma and coded in Visual Studio Code by yours truly. Built with Next.js and Tailwind CSS, deployed with Vercel. All text is set in the Inter typeface."

## `Tardis` (`src/components/Tardis.tsx`)

- Client component; `useState` container ref passed to `Dialog.Portal`.
- Outer: `div.absolute.bottom-0.right-0`.
- Trigger: `button.hover:-text-teal-300.inline-flex.items-center.px-2.py-4.font-medium.text-slate-400.hover:-translate-y-2`; sr-only "Click to time travel"; `next/image` `/images/tardis/rotate.gif`, alt "Spinning Tardis from Doctor Who", 100×86 (GIF unoptimized by Next automatically).
- Overlay: `DialogOverlay portal fixed left-0 top-0 z-40 h-screen w-screen bg-slate-900/10 backdrop-blur transition` with `.portal-inner` containing five empty `div`s.
- Content: `DialogContent fixed left-1/2 top-1/2 z-40 flex h-full w-full -translate-x-1/2 -translate-y-1/2 justify-center rounded sm:items-center`.
- Close: `Dialog.Close asChild` with button classes `absolute right-0 top-0 p-4 hover:text-slate-200 focus-visible:text-slate-200` (placement comes from live Radix Close CSS/DOM — verified identical rendered classes in QA) + `aria-label="Close"` + close icon `h-7 w-7`.
- Title: `mx-auto mb-12 max-w-xs text-center text-2xl font-semibold leading-tight tracking-tight text-slate-700 sm:text-3xl lg:max-w-md lg:text-4xl` → "Looking for a different site? Go back in time..."
- Versions grid: `ul.inline-grid.grid-cols-1.gap-2.md:grid-cols-2` with `aria-label="Previous iterations of AbderrazzakElkhatabi.com"` inside `div.flex.justify-center`; cards `a.group.relative.block.transition-all`, `aria-label="AbderrazzakElkhatabi.com version N"`; image `next/image` 180×48 classes `mx-auto rounded border-2 border-zinc-900/30 drop-shadow-md group-hover:drop-shadow-xl`; overlay `div.absolute.left-0.top-0.hidden.h-full.w-full.items-center.justify-center.rounded.border-4.border-teal-400/0.bg-zinc-900/30.align-middle.opacity-0.backdrop-blur-sm.transition-opacity.group-hover:opacity-100.group-focus-visible:opacity-100.lg:flex` + `h3.not-sr-only.text-xl.font-semibold.text-white` → `vN`.
- Credit: `a.absolute.inset-x-0.bottom-0.z-40.block.p-8.text-center.text-xs.text-slate-500.underline.hover:text-slate-200.focus-visible:text-slate-200.sm:left-auto.md:p-4` → `https://codepen.io/jasesmith/pen/qqgvZe`, `aria-label="Credit: A Portal to Tomorrow by @jasesmith (opens CodePen in a new tab)"`, text "A Portal to Tomorrow by @jasesmith".
