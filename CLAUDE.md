# svelte-ui

A Svelte 5 UI kit for apps and websites, styled after Apple's design: calm, minimal, generous spacing, soft depth, solid surfaces. Built on shadcn-svelte (Bits UI), Tailwind v4 and tailwind-variants. The homepage (`src/routes/+page.svelte`) is the docs.

## Commands

- `npm run check`: type check
- `npm run lint`: Prettier and ESLint (`npx prettier --write src` fixes formatting)
- `npm run build`: builds the docs, packages the library and runs publint

Run all three after a change. The user runs the dev server on localhost:5173. Don't start or stop it. Verify changes in the browser there.

## Layout

- `src/lib/components/<name>/`: components, one folder each
- `src/lib/sections/<name>/`: full-width page sections (hero, CTA…), built on `Section`
- `src/lib/styles/theme.css`: all design tokens and custom utilities. The single source of truth.
- `src/lib/index.ts`: the public API, grouped like the docs
- `src/lib/internal/`: helpers that aren't exported
- `src/docs/`: docs content: `registry.ts` (entries and groups), `demos/<slug>.svelte`, `foundations.svelte`

Import with `#lib/...` inside the library. Docs demos import from `'#lib'`, which the code panel shows as `'svelte-ui'`.

## Consistency rules

Consistency matters more than anything else here. Every component should look like it belongs with every other one. Before you style something, find the existing component it resembles and copy its choices. Don't invent new ones.

**Use the tokens, never raw values.** No hex/oklch colors, arbitrary pixel sizes, one-off shadows or custom easings in components. If a value is missing, add a token to `theme.css` and document it in Foundations. Don't hard-code it.

- **Color:** semantic tokens only (`bg-primary`, `text-muted-foreground`, `bg-fill`, `bg-fill-strong`, `border`…). Status colors are `primary` (info), `success`, `warning` and `destructive`. Every color must work in light and dark mode.
- **Type:** the named scale only: `text-display`, `text-title-1/2/3`, `text-headline`, `text-lead`, `text-body`, `text-callout`, `text-subhead` (the default UI text), `text-footnote` and `text-caption`. Don't use `text-sm`, `text-lg` or arbitrary sizes. Each style already sets line height, letter spacing and heading weight, so don't add `tracking-*` or `leading-*` unless you have a reason.
- **Spacing:** Tailwind's 4px scale, on the established steps: 6–8px for tight pairs, 12px for rows of controls, 16px for stacked content. Use `p-(--card-padding)` for large surfaces and `p-(--panel-padding)` for compact ones (alerts, toasts). Every popover (menus, submenus, selects, pickers, popovers, tooltips, navigation menu panels) opens `POPOVER_GAP` (4px, in `src/lib/internal/floating.ts`) from the visible edge it opens off: the trigger, or the bar or menu the trigger sits in. Use the constant, never a literal offset.
- **One gap per relationship.** Two things with the same relationship get the same gap, everywhere. Before you set a margin or padding, find where that relationship already exists and use its value; never pick a new one. A page's top and bottom padding is a gap too: it matches the gap between that page's top-level sections. The docs page's vertical rhythm (`src/routes/+page.svelte`):
  - 96px and a separator between top-level sections, and 96px above the first and below the last
  - 96px between categories, 80px between blocks inside a section
  - 48px from a section's or category's heading to its content
  - 24px from a block's description to its content
- **Insets take up space.** Give chrome its inset with padding, not with `top-*`, translate or a negative margin, so the content after it starts where the chrome visually ends. Measure gaps from the visible edge (the header bar), not the element's box.
- **Radius:** the role tokens, never `rounded-md` and the like: `rounded-control` (pills: buttons, inputs, badges, tabs), `rounded-field` (textareas), `rounded-check`, `rounded-item` (menu items), `rounded-panel` (popovers, menus), `rounded-card`, `rounded-dialog`, `rounded-chrome` (sidebar panel, same as the header bar) and `rounded-inset` (items inside chrome). Rows inside a container (menu items, sidebar rows, tabs) are pills, and the container's radius is the row's radius plus its padding: menus are 8px padding around 16px rows in a 24px panel, like the sidebar's 8px around 20px rows in 28px.
- **Surfaces:** `glass` (cards), `glass-thick` (overlays), `glass-thin` (inputs, tab tracks). All surfaces are solid: never use `backdrop-filter` or blur. The `glass-docked` modifier goes next to `glass` (no floating edge or shadow, for chrome attached to the window's edge; add a `border-glass-edge` hairline on the side facing the page). Add modifiers instead of a utility per combination, and give each component option that changes one its own prop (like Header's `floating`). Status tint comes from the `tones` in `alert/variants.ts`, which feed `--tone` into the glass utilities.
- **Elevation:** `shadow-xs/sm/md/lg` (the elevation scale). Buttons with a fill or border (default, secondary, destructive, outline) use `raised`: a top highlight, a hairline outline and `shadow-xs`, the same three layers `glass-thin` gives inputs. Controls that sit side by side should look equally raised.
- **Motion:** `ease-glass` for most transitions, `ease-spring` for things that open or move into place. Popovers use `popover-motion`. Durations are 150–300ms for color and state, 500ms for spring entrances.
- **Interaction:** use `focus-ring` and `invalid-ring` (never custom outlines) and `hover:tint` for glass hovers. Only clickable things get hover effects. Pressed buttons scale to 0.97. Disabled means `opacity-40` with the default cursor, never `cursor-not-allowed`.

**Check a new component against the ones next to it, not just on its own.** Before you call it done, put it beside the components it will sit next to (a sidebar beside the header, a toast beside an alert) and measure in the browser:

- **Edges line up.** Floating chrome is inset 12px from the window, and the gap between two pieces of chrome is also 12px.
- **Vertical gaps match too.** Measure the gaps above, between and below the blocks of a page, including the first and the last, and compare them with the rhythm above. Fixing one gap means checking its neighbors.
- **Content keeps its distance from chrome.** Page content (text, cards) sits 48px from chrome beside it, like an open sidebar. The 12px gap is only between two pieces of chrome. Content's outer edges still follow the chrome: with nothing beside it, content spans exactly the header bar's width.
- **Surfaces align with chrome's edges, text with its contents.** Cards, previews and code blocks line up with the header bar's edges. Headings and paragraphs on the page sit 8px further in (`px-2`), where the bar's own buttons start. Text inside a card follows the card's padding instead.
- **Gaps match.** Buttons in the same bar have the same size and the same inset from the bar's edge.
- **Corners nest.** An inner shape's radius is the outer radius minus the gap between them (a 28px panel with 8px padding holds 20px items). A radius larger than half an element's height gets clamped by the browser, so check the radius actually drawn.
- **Heights match the control sizes.** Rows and buttons use the standard heights (40px default) unless there's a reason not to.

Fix any mismatch before reporting the work as finished.

## Writing a component

- **Svelte 5 runes** (`$props`, `$state`, `$derived`), with TypeScript.
- **Exports:** each folder's `index.ts` exports `Root` (plus parts like `Title`) and a named alias. Consumers write `<Card.Root>`. Add the component to `src/lib/index.ts` under the right group.
- **Props:** accept `class` and merge it last with `cn(...)`. Spread `...restProps`, support `ref = $bindable(null)` and set `data-slot="<name>"`.
- **Variants:** use `tv()` in a plain `variants.ts` next to the component, not in `<script module>`, where ESLint can't see the types. Always import `tv` from `#lib/utils`, never from `'tailwind-variants'`: the plain one has its own class merger, which drops text styles like `text-caption` when a variant sets a text color.
- **Semantics first:**
  - Use real elements (`button`, `a`, `dl`, `h1–h6`).
  - Titles take a `level` prop (`HeadingLevel`), keeping heading level separate from size.
  - Links are always underlined.
  - Status messages use `role="status"`; only urgent ones use `role="alert"`.
  - Form controls read the `Field` context for their id, `aria-describedby` and `aria-invalid`.
- **Polymorphism:** offer a `child` snippet (like Bits UI) rather than an `as` prop on interactive components.
- **Sections take content the same way.** Read the section next to yours before adding a prop, and use its name, type and rendering:
  - Text slots (`eyebrow`, `title`, `description`, `copyright`) are `Content` (`string | Snippet`, from `utils.ts`), rendered with `internal/content.svelte`. A string covers plain text; a snippet allows a badge, link or emphasis.
  - Areas of markup (`actions`, `media`, `brand`) are snippets.
  - Repeated items (features, plans, footer columns) are typed data arrays, with a snippet prop (`item`, `action`) to override how one renders.
  - Everything is optional except what the thing can't exist without (a quote, a post's title, a stat's value and label). Leave any part out and nothing renders in its place: no empty wrapper, gap or separator. Section-level: eyebrow and description are always optional; title is required only in Hero and CTA.
  - Never invent content the user didn't give: no generated initials, placeholder names or default images. A missing avatar means no avatar.
  - Demos use real-looking placeholder content, including images (SVGs in `static/demo/`, passed as plain URLs like `/demo/avatar-1.svg`), so every optional part is shown working.
  - Every section draws its eyebrow, title and description with `Section.Header` (`level={1}` for the hero), never its own markup, so they look the same everywhere.
  - Layout is `variant`; anything that combines with any layout (a card surface, icon placement) is its own prop.
  - Widths come from two tokens, never `max-w-2xl` and the like: `--container-max` for wide layouts (grids, splits, rows of cards; `Section` applies it) and `--reading-width` for anything in a single centered column (section headers, Article and FAQ via `internal/reading-column.svelte`, a lone card, a single quote, a list of rows).
- **New text styles:** if you add one, add it to `textStyles` in `utils.ts` too, so `cn` and `tv` merge it as a font size.
- **Vendored code:** shadcn-generated components are excluded from some lint rules in `eslint.config.js`. Keep new code fully typed and lint-clean.

## Docs

Every component and section gets a docs entry: add a demo in `src/docs/demos/` and an `entry()` in `registry.ts` under the right group. A component with variants gets one entry with a variant switcher (`entry(slug, title, description, bleed, [[demoSlug, label], …])`), not one entry per variant. The default variant comes first and its demo passes no `variant` prop. Design-wide decisions (tokens, scales, conventions) go in Foundations.

Write docs copy in plain, short sentences. Demos should show real usage that people can copy, not every possible prop.
