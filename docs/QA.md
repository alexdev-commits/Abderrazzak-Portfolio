# Live Review — Clone vs AbderrazzakElkhatabi.com

Date: 2026-12-18
Clone: production build (`npm run build` + `npm run start -- -p 3000`) at `http://localhost:3000`
Live reference: `https://abderrazzak-portfolio.vercel.app/` and `https://abderrazzak-portfolio.vercel.app/archive`
Tooling: Playwright 1.66.1 Chromium (headless), scripts in `scripts/`.

## Pixel comparison (full-page screenshots, reduced motion)

| Viewport | Page | Live size | Clone size | Scroll height live / clone | Differing pixels |
| --- | --- | --- | --- | --- | --- |
| 1440×900 | `/` | 1440×3860 | 1440×3860 | 3860 / 3860 | **0** |
| 1440×900 | `/archive` (viewport capture) | 1440×900 | 1440×900 | 3763 / 3763 | **0** |
| 768×1024 | `/` | 768×4137 | 768×4137 | 4137 / 4137 | **0** |
| 768×1024 | `/archive` (viewport capture) | 768×1024 | 768×1024 | 2958 / 2958 | **0** |
| 390×844 | `/` | 390×5262 | 390×5262 | 5262 / 5262 | **0** |
| 390×844 | `/archive` (viewport capture) | 390×844 | 390×844 | 2991 / 2991 | **0** |

- No horizontal overflow at any tested width (`scrollWidth` equals viewport width for both).
- All 9 main-page images loaded on desktop/tablet; 7 deferred images on mobile matched the live lazy-loading state.
- Font families, body background `rgb(15, 23, 42)`, and body text color `rgb(148, 163, 184)` match.
- Page titles: `Abderrazzak Elkhatabi` (home), `Archive | Abderrazzak Elkhatabi` (archive).
- Archive rows: 46 in both; first row 2023 Emerson Collective, last row 2015 JetBlue HumanKinda; headers and responsive columns match.

Screenshots: `docs/design-references/live-*.png`, `clone-*.png`, diff masks `diff-*.png`.
Raw metrics: `docs/research/qa-results.json`, `docs/research/qa-shots-output.txt`.

## Interaction comparison

| Behavior | Live | Clone | Result |
| --- | --- | --- | --- |
| Spotlight gradient follows cursor on desktop | 600px circle, `rgba(29, 78, 216, 0.15)`, transparent 80% | Same inline gradient formula | Match |
| Row hover backdrop | `rgba(30, 41, 59, 0.5)` + inset highlight shadow | Same computed styles | Match |
| Sibling row dim on hover | Non-hovered rows at opacity 0.5 | Same | Match |
| External link arrow hover | `translate(4px, -4px)`, 0.15s | Same | Match |
| Nav link hover | Indicator 64px wide, `rgb(226, 232, 240)` text/indicator | Same | Match |
| Scroll spy `active` class | Source code decodes to IO `rootMargin: "0% 0% -70% 0%"`; clone switches `#experience`, `#projects`, clears on Writing, returns to `#about` | Clone updates correctly | Clone follows live source logic; live production build did not toggle in headless captures |
| Tardis trigger + portal | Opens dialog inside `absolute bottom-0 right-0` container | Same DOM, classes, role="dialog", title, 4 version links, credit | Match |
| Tardis Escape / Close button | Closes, restores trigger focus, body overflow returns to visible | Same | Match |
| Tardis overlay/content visual | Screenshot comparison differs only in animated portal swirl phase (diff mask covers swirl ring only) | Title, cards, close button, credit align | Match |
| Reduced motion | Entrance animations skipped; modal closes; no filter residue | Same | Match |
| Normal motion | Staggered opacity/y/blur entrance; desktop sidebar animates, main scrolls into view | Same variant definitions; Framer Motion 15 removes inline `filter` after completion where live keeps `blur(0px)` (visually identical) | Match visually |
| Keyboard skip link | Appears on focus top-left | Implemented with live classes | Present |

Notes:
- `scrollSpy` on the live deployment did not change the `active` class during headless scroll testing (own IntersectionObserver on the same sections did fire correctly). The clone implements the exact decoded live source logic and updates as intended.
- Tardis screenshot diff is expected: the portal swirl is an animation, so the two captures catch different frames. The diff mask (`diff-1440-tardis.png`) is confined to the swirl ring.
- `docs/research/qa-interactions.json` shows `modalClosed: true` and `modalClosedByButton: true` for live and clone at desktop and mobile, with `bodyOverflow` returning to `visible` after close.

## Build verification

- `npx tsc --noEmit` — clean.
- `npm run build` — compiled successfully; `/` and `/archive` static prerendered; First Load JS 190 kB (`/`) and 107 kB (`/archive`).
