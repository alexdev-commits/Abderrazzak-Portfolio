# Component Specs — Archive Page

`src/app/archive/page.tsx` (server component, static prerender)

- Metadata: `title: "Archive"` → rendered title `Archive | Abderrazzak Elkhatabi`.
- Wrapped in `Spotlight`, then `div.lg:py-24` (no extra `.font-sans` needed because Spotlight's inner shell already carries it).
- Back link: Next `Link href="/"` classes `group mb-2 inline-flex items-center font-semibold leading-tight text-teal-300`; icon `arrow-internal` classes `mr-1 h-4 w-4 rotate-180 transition-transform group-hover:-translate-x-2`; text "Abderrazzak Elkhatabi".
  - Note: live uses the right-pointing internal arrow rotated 180°, not the external arrow; identical visually in QA.
- `h1.text-4xl.font-bold.tracking-tight.text-slate-200.sm:text-5xl` → "All Projects".
- Table `table#content.mt-12.w-full.border-collapse.text-left`.
- `thead.sticky.top-0.z-10.border-b.border-slate-300/10.bg-slate-900/75.px-6.py-5.backdrop-blur`:
  - th class: `py-4 pr-8 text-sm font-semibold text-slate-200`.
  - Columns: Year, Project, Made at (`hidden ... lg:table-cell`), Built with (`hidden ... lg:table-cell`), Link (`hidden ... sm:table-cell`).
- `tbody`: one `<tr>` per row, `border-b border-slate-300/10 last:border-none`.
  - Year `td.py-4.pr-4.align-top.text-sm` → `div.translate-y-px` with `new Date(date).getFullYear()`.
  - Project `td.py-4.pr-4.align-top.font-semibold.leading-snug.text-slate-200`:
    - On mobile (`sm:hidden`): `ExternalLink` to first link's URL (small) if row has links, else plain title.
    - On `sm+` (`hidden sm:block`): plain title.
  - Made at `td.hidden.py-4.pr-4.align-top.text-sm.lg:table-cell` → `div.translate-y-px.whitespace-nowrap` with `madeAt` (may be undefined → empty cell).
  - Built with `td.hidden.py-4.pr-4.align-top.lg:table-cell` → `ul.flex.-translate-y-1.5.flex-wrap` → `li.my-1.mr-1.5` → `Tag`.
  - Link `td.hidden.py-4.align-top.sm:table-cell`:
    - If row has links: `ul.translate-y-1` → `li.mb-1.flex.items-center`.
    - If there are 2+ links, GitHub links are filtered out of the Link column (they remain in the data/desktop project title mapping? — table follows live logic: for multi-link rows, Link column shows non-GitHub links).
    - GitHub link: `<a class="flex items-center text-sm text-slate-400" target="_blank" rel="noreferrer noopener" aria-label="GitHub (opens in a new tab)">` → "GitHub" + GitHub icon `ml-1.5 h-3.5 w-3.5 shrink-0`.
    - Other links: `ExternalLink` with `className="text-sm text-slate-400"` and `small`.
- Data: `src/data/archive.ts`, interface `ArchiveProject { date, title, madeAt?, builtWith[], links?[] }`, 46 rows extracted verbatim from live `archive-page.js`.
- Verified: 46 rows, first row 2023 Emerson Collective, last row 2015 JetBlue HumanKinda, identical rendered text/headers across 1440/768/390.
