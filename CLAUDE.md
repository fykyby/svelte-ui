# fykyby/svelte-ui

A Svelte 5 UI kit for apps and websites, with a calm, minimal design: generous spacing, soft depth, solid surfaces. Built on shadcn-svelte (Bits UI), Tailwind v4 and tailwind-variants. The site in `src/routes/` is the docs: a static site, prerendered and published to GitHub Pages on every push to `main` (`.github/workflows/docs.yml`).

## Commands

- `npm run format`: formats every file with Prettier (`prettier --write .`)
- `npm run check`: type check
- `npm run lint`: checks formatting (Prettier) and runs ESLint
- `npm run build`: builds the docs, packages the library and runs publint

Run all four after a change, in this order, so formatting is fixed before it is checked. The user runs the dev server on localhost:5173. Don't start or stop it. Verify changes in the browser there.

## Layout

- `src/lib/components/<name>/`: components, one folder each
- `src/lib/sections/<name>/`: full-width page sections (hero, CTA…), built on `Section`
- `src/lib/styles/theme.css`: all design tokens and custom utilities. The single source of truth.
- `src/lib/index.ts`: the public API, grouped by what components do
- `src/lib/internal/`: helpers that aren't exported
- `src/routes/`: the docs site: the start page, `docs/getting-started`, `docs/guides/[slug]`, `docs/foundations` and `docs/[part]/[slug]` (one page per component and section)
- `src/docs/`: docs content: `registry.ts` (entries), `demos/<slug>.svelte`, `foundations.svelte`, `guides/` (Markdown), `api/` (prop tables, read from the types), `nav.ts` (the sidebar)

Import with `#lib/...` inside the library. Docs demos import from `'#lib'`, which the code panel shows as `'@fykyby/svelte-ui'`.

## Design rules

**Read and follow [`src/lib/DESIGN.md`](src/lib/DESIGN.md) before you style anything.** It holds the design rules: tokens (color, type, spacing, radius, surfaces, elevation, motion, interaction, widths), layout and content. It ships in the package, so apps built with the kit follow the same rules. Change a rule there, not here.

What only applies inside this repo:

- **Missing values** become a token in `theme.css`, documented in Foundations (`src/docs/foundations.svelte`).
- **Popover offsets** use `POPOVER_GAP` (4px) from `src/lib/internal/floating.ts`, measured from the visible edge a popover opens off: the trigger, or the bar or menu the trigger sits in. Never a literal offset. Collision padding is `COLLISION_PADDING` (12px) from the same file.
- **Surface options:** add glass modifiers instead of a utility per combination, and give each component option that changes one its own prop (like Header's `floating`). Status tint comes from the `tones` in `alert/variants.ts`, which feed `--tone` into the glass utilities.
- **The docs pages' vertical rhythm** (`src/routes/docs/`):
  - 96px above the first block and below the last
  - 48px from a page's title and description to its content, and from the Props heading to the first table
  - 80px between the blocks of a page (the example, the props, each block of Foundations)
  - Every page is one column, `--docs-width` wide (`src/routes/layout.css`), centered on the window (not on the room beside the sidebar), with “On this page” to its right from the `docs` breakpoint up.
  - 48px between prop tables, 24px from a block's heading or description to its content

**Check a new component against the ones next to it, not just on its own.** Before you call it done, put it beside the components it will sit next to (a sidebar beside the header, a toast beside an alert) and measure in the browser against the layout rules in `DESIGN.md`: edges, gaps above, between and below blocks (including the first and the last, compared with the docs rhythm above), distance from chrome, alignment, nested corners (check the radius actually drawn) and control heights. Fixing one gap means checking its neighbors.

Fix any mismatch before reporting the work as finished.

## Writing a component

- **Svelte 5 runes** (`$props`, `$state`, `$derived`), with TypeScript.
- **Exports:** each folder's `index.ts` exports `Root` (plus parts like `Title`) and a named alias. Consumers write `<Card.Root>`. Add the component to `src/lib/index.ts` under the right group.
- **Props:** accept `class` and merge it last with `cn(...)`. Spread `...restProps`, support `ref = $bindable(null)` and set `data-slot="<name>"`.
- **Variants:** use `tv()` in a plain `variants.ts` next to the component, not in `<script module>`, where ESLint can't see the types. Always import `tv` from `#lib/utils`, never from `'tailwind-variants'`: the plain one has its own class merger, which drops text styles like `text-caption` when a variant sets a text color.
- **Semantics first:**
  - Follow the content rules in `DESIGN.md` (real elements, `level` props, underlined links, status roles). Titles take `HeadingLevel`.
  - Form controls read the `Field` context for their id, `aria-describedby` and `aria-invalid`.
- **Text the component writes itself** (button labels, screen reader text) comes from `useStrings()` in `components/strings/context.ts`, never a literal in the markup. Add new ones to `defaultStrings`.
- **Keys:** key `{#each}` over content the app passes in by index, never by its text: two items may share it, and duplicate keys crash.
- **Polymorphism:** offer a `child` snippet (like Bits UI) rather than an `as` prop on interactive components.
- **Sections take content the same way.** Read the section next to yours before adding a prop, and use its name, type and rendering:
  - Text slots (`eyebrow`, `title`, `description`, `copyright`) are `Content` (`string | Snippet`, from `utils.ts`), rendered with `internal/content.svelte`. A string covers plain text; a snippet allows a badge, link or emphasis.
  - Areas of markup (`actions`, `media`, `brand`) are snippets.
  - Repeated items (features, plans, footer columns) are typed data arrays, with a snippet prop (`item`, `action`) to override how one renders.
  - Everything is optional except what the thing can't exist without (a quote, a post's title, a stat's value and label). Leave any part out and nothing renders in its place: no empty wrapper, gap or separator. Section-level: eyebrow and description are always optional; title is required only in Hero and CTA.
  - Demos use real-looking placeholder content, including images (SVGs in `static/demo/`, passed as plain URLs like `/demo/avatar-1.svg`), so every optional part is shown working.
  - Every section draws its eyebrow, title and description with `Section.Header` (`level={1}` for the hero), never its own markup, so they look the same everywhere.
  - Every section takes `spacing` and passes it to `Section`.
  - Layout is `variant`; anything that combines with any layout (a card surface, icon placement) is its own prop.
  - Widths use the two width tokens from `DESIGN.md`. Article and FAQ get `--reading-width` through `internal/reading-column.svelte`, and section headers apply it themselves.
- **New text styles:** if you add one, add it to `textStyles` in `utils.ts` too, so `cn` and `tv` merge it as a font size.
- **Vendored code:** shadcn-generated components are excluded from some lint rules in `eslint.config.js`. Keep new code fully typed and lint-clean.

## Docs

Every component and section gets a docs entry, which becomes its own page: add a demo in `src/docs/demos/` and an `entry()` in `registry.ts`. Foundations, Components and Sections each list their entries A–Z by title, with no categories, so put a new one in its alphabetical place (and a new Foundations block likewise). A component with variants gets one entry with a variant switcher (`entry(slug, title, description, bleed, [[demoSlug, label], …])`), not one entry per variant. The default variant comes first and its demo passes no `variant` prop. Design-wide decisions (tokens, scales, conventions) go in Foundations.

**Prop tables are generated** from the components' types, never written by hand: `src/docs/api/extract.ts` reads each prop's type, its `/** … */` comment and its default in `$props()`. To describe a prop, comment it in the component. An entry shows the export named like its slug; map any other in `registry.ts` (`api`). Restart the dev server to see changed props.

**Guides** are Markdown in `src/docs/guides/`, listed in its `index.ts`. Design rules come from `DESIGN.md`. Update a guide when setup or a convention for apps changes.

The package also ships a usage guide for apps (`dist/USAGE.md` and `dist/examples/`), built by `src/docs/usage/build.ts` during `prepack` from the same guides, the `registry.ts` titles and descriptions, and the demos. So guides must read well in both places: no links to docs pages. Give each guide `##` headings: they make its “On this page” list. Its intro is `src/docs/usage/USAGE.md`.

**Links and images:** the site is served under `/svelte-ui`, so link with `resolve()` from `$app/paths`. Demos use plain URLs (`/demo/…`); the build adds the base path (`vite.config.ts`).

Write docs copy in plain, short sentences. Demos should show real usage that people can copy, not every possible prop.
