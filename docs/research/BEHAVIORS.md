# Behaviors — AbderrazzakElkhatabi.com clone

All behaviors below were decoded from the live chunks (`docs/research/live-js/`) and verified against the live site.

## 1. Mount + device detection (`HomePage`)

- `useSyncExternalStore` subscribes to `matchMedia("(min-width: 1024px)")`; server snapshot is `false`.
- `isMounted` flips in `useEffect`. Until mounted, the root div receives `style={{ opacity: 0 }}`.
- `device = isMounted ? (isDesktop ? "desktop" : "mobile") : null`.
- Entrance animations are disabled when `useReducedMotion()` returns true.
  - Mobile: root gets `initial="hidden"`, `whileInView="show"`, `viewport={{ once: true, amount: "some" }}`.
  - Desktop: `Sidebar` gets `initial="hidden"`, `animate="show"`; the main inner `motion.div` gets `variants`, `initial="hidden"`, `whileInView="show"`, `viewport={{ once: true, amount: "some" }}`.
  - Section sticky headers only carry item variants in mobile animation mode.

## 2. Motion variants (`src/components/motion.ts`)

- Container: `hidden: {}`, `show.transition.delayChildren: stagger(0.05, { startDelay: 0.04 })`.
- Item: `hidden: { opacity: 0, y: 10, filter: "blur(4px)" }`, `show: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 0.35, ease: [0.25, 0.1, 0.25, 1] } }`.
- Applied to: Sidebar h1/h2/p, nav items (desktop orchestration), social items, section paragraphs, experience/project/writing list items and trailing links, footer.

## 3. Scroll spy

Runs in `useEffect` once on the main page:

```
nav = document.querySelector(".nav")
if (!nav || window.innerWidth < 1024) return
observer = new IntersectionObserver(callback, { rootMargin: "0% 0% -70% 0%", threshold: 0 })
observe all four section elements (about, experience, projects, writing)
callback per entry with isIntersecting:
  remove "active" from nav.querySelector("a[href].active")
  add "active" to nav.querySelector(`a[href="#${entry.target.id}"]`) if present
```

- Writing has no nav link, so the active state is cleared while Writing is the intersecting section.
- Nav `.active` CSS (from live stylesheet) widens the indicator, lightens its background, and changes `.nav-text` color.

## 4. Spotlight cursor gradient

- `onMouseMove` on the `.group/spotlight` root, only when `window.innerWidth >= 1024`.
- Computes cursor offset relative to the root and writes inline `background: radial-gradient(600px circle at ${x}px ${y}px, rgba(29, 78, 216, 0.15), transparent 80%)`.
- Initial inline background uses `0px 0px`.

## 5. Tardis dialog

- Radix Dialog: trigger button at bottom-right with `sr-only` "Click to time travel" + spinning Tardis GIF.
- Portal is mounted into the local `absolute bottom-0 right-0` container (not `document.body`), so the portal artwork sits behind/around the content.
- Opens with overlay blur + rotating portal layers; content has skewed title, hoverable version links (hover shows version label overlay on `lg`), credit link bottom-right.
- Escape and Close button (with `aria-label="Close"`) close the dialog, restore focus to the trigger, and restore body scroll (`overflow: hidden` while open, `visible` after closing). Exit transition completes before unmount.
- Close button is positioned in the content container (`absolute right-0 top-0` via the Close part, plus live-matching utility classes on the button itself).

## 6. Hover effects

- Experience/Projects/Writing lists use `group/list`; rows use `lg:group-hover/list:opacity-50` with `lg:hover:!opacity-100`.
- Hovered row shows `lg:group-hover:bg-slate-800/50`, inset highlight shadow, and drop shadow via `CardOverlay`.
- Images brighten border from `border-slate-200/10` to `group-hover:border-slate-200/30`.
- External arrow icons translate `(+4px, -4px)` on link hover/focus-visible.
- Nav link hover widens the indicator from `w-8` to `w-16` and brightens it/text.
- About Korok seeds: 11 spans change to red/orange/yellow/lime/green/teal/cyan/sky/blue/indigo/violet and shift up 1px on wrapper hover, staggered 50–300ms; custom Elma cursor appears on `lg`.

## 7. GitHub stars (Projects)

- Client-side fetch on mount for projects with a `github` URL: `https://api.github.com/repos/bElkhatabi7/<repo>` where `<repo>` is path segment 4 of the URL.
- Renders the star icon + `Number(stargazers_count).toLocaleString("en")` link only after a truthy count arrives; failures are logged and leave the link hidden.

## 8. Links and navigation

- Internal navigation uses Next.js `Link` (`/`, `/archive`); external links use `<a target="_blank" rel="noreferrer noopener">`.
- Archive back link is a Next `Link` to `/` with a rotated arrow-internal icon and `group-hover:-translate-x-2`.
- Résumé link opens `/resume.pdf` in a new tab with `aria-label="View Full Résumé (opens in a new tab)"`.
- Skip link appears at top-left on keyboard focus (`focus-visible:translate-x-0`).
- Smooth scrolling via `html.scroll-smooth`; section `scroll-mt-*` offsets anchor targets.

## 9. Archive table

- 46 rows from `src/data/archive.ts` (extracted from the live `archive-page.js` data array).
- Row links: GitHub links get the GitHub icon; all other links use the external arrow icon.
- Responsive columns:
  - `< sm`: Year + Project (linked title when links exist).
  - `sm`: adds Link column; project names are plain text.
  - `lg`: adds Made at and Built with (tech tags).
- Sticky translucent `thead` with backdrop blur; rows separated by `border-slate-300/10`, last row has no border.
