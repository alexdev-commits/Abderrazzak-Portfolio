# Component Specs — Shared Primitives

## `Spotlight` (`src/components/Spotlight.tsx`)

- Client component.
- Root: `div.__variable_20b187.group/spotlight.relative` with `onMouseMove`.
- Spotlight layer: `pointer-events-none fixed inset-0 z-30 transition duration-300 lg:absolute`; inline radial gradient.
- Inner shell: `mx-auto min-h-screen max-w-screen-xl px-6 py-12 font-sans md:px-12 md:py-16 lg:py-0`.
- Skip link: `absolute left-0 top-0 block -translate-x-full rounded bg-yellow-500 px-4 py-3 text-sm font-bold uppercase tracking-widest text-slate-900 focus-visible:translate-x-0 focus-visible:text-slate-900`.
- Only updates gradient when `window.innerWidth >= 1024`.

## `Icon` (`src/components/Icons.tsx`)

- Props: `use` (icon name) and `className` (default `"h-4 w-4"`).
- Names: `github`, `instagram`, `twitter`, `twitter-x`, `linkedin`, `goodreads`, `codepen`, `arrow-external`, `arrow-internal`, `star`, `download`, `close`, `link`.
- Paths/attrs copied from live icon module 1365 (`docs/research/icons-parsed.txt`).
- Every SVG has `aria-hidden="true"` and `fill="currentColor"` (except `codepen` uses `fill="none" stroke="currentColor"` and `twitter-x` uses `fill="none"` on svg with filled path).

## `ExternalLink` (`src/components/Link.tsx`)

- Props: `title`, `url`, optional `label`, `className`, `fill`, `small`.
- Anchor classes: `inline-flex items-baseline font-medium leading-tight text-slate-200 ${className} group/link ${small ? "text-sm" : "text-base"}`.
- Attributes: `href`, `target="_blank"`, `rel="noreferrer noopener"`, `aria-label="${label || title} (opens in a new tab)"`.
- Optional overlay span when `fill`: `absolute -inset-x-4 -inset-y-2.5 hidden rounded md:-inset-x-6 md:-inset-y-4 lg:block`.
- Splits title so the final word + external arrow live in `<span class="inline-block">`; non-final words stay inline. Arrow classes: `inline-block h-4 w-4 shrink-0 transition-transform group-hover/link:-translate-y-1 group-hover/link:translate-x-1 group-focus-visible/link:-translate-y-1 group-focus-visible/link:translate-x-1 motion-reduce:transition-none` plus `ml-0.5` when `small`, otherwise `ml-1 translate-y-px`.

## `InternalArrowLink` (`src/components/Link.tsx`)

- Next `Link` used for "View Full Project Archive".
- Classes: `inline-flex items-center font-medium leading-tight text-slate-200 ${className} group`.
- Splits title between normal text and `whitespace-nowrap` last word + `arrow-internal` (`ml-1 inline-block h-4 w-4 shrink-0 -translate-y-px transition-transform group-hover:translate-x-2 group-focus-visible:translate-x-2 motion-reduce:transition-none`).
- Includes optional underline span `pb-px transition motion-reduce:transition-none` matching live archive link treatment.

## `Tag` (`src/components/Tag.tsx`)

```
div.flex.items-center.rounded-full.bg-teal-400/10.px-3.py-1.text-xs.font-medium.leading-5.text-teal-300
```

## `CardOverlay` (`src/components/CardOverlay.tsx`)

```
div.absolute.-inset-x-4.-inset-y-4.z-0.hidden.rounded-md.transition.motion-reduce:transition-none.lg:-inset-x-6.lg:block.lg:group-hover:bg-slate-800/50.lg:group-hover:shadow-[inset_0_1px_0_0_rgba(148,163,184,0.1)].lg:group-hover:drop-shadow-lg
```
