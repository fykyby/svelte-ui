# fykyby/svelte-ui design rules

fykyby/svelte-ui is calm and minimal: generous spacing, soft depth, solid surfaces. These rules apply to the kit's own components and to anything you build next to them. Follow them, and a custom card, page or form will look like it belongs with the rest.

All tokens and utilities come from `theme.css`.

## Consistency first

Every part of the interface should look like it belongs with every other part. Before you style something, find the existing component it resembles and copy its choices. Don't invent new ones.

**Use the tokens, never raw values.** No hex or oklch colors, arbitrary pixel sizes, one-off shadows or custom easings. If a value is missing, define it once as a token and use that, instead of hard-coding it in one place.

## Tokens

- **Color:** semantic tokens only (`bg-primary`, `text-muted-foreground`, `bg-fill`, `bg-fill-strong`, `border`…). Status colors are `primary` (info), `success`, `warning` and `destructive`. For colored text and icons use the `-text` versions (`text-primary-text`, `text-success-text`, `text-warning-text`, `text-destructive-text`), which stay readable on every surface; the plain ones are for fills. Highlighted rows use `bg-accent`. Every color must work in light and dark mode.
- **Type:** the named scale only: `text-display`, `text-title-1/2/3`, `text-headline`, `text-lead`, `text-body`, `text-callout`, `text-subhead` (the default UI text), `text-footnote` and `text-caption`. Don't use `text-sm`, `text-lg` or arbitrary sizes. Each style already sets line height, letter spacing and heading weight, so don't add `tracking-*` or `leading-*` unless you have a reason. Merge classes with `cn` from the package: it knows these are font sizes.
- **Spacing:** Tailwind's 4px scale, on the established steps: 6–8px for tight pairs, 12px for rows of controls, 16px for stacked content. Use `p-(--card-padding)` for large surfaces and `p-(--panel-padding)` for compact ones (alerts, toasts). Popovers open 4px from the edge they open off. An item's title and description are 8px apart.
- **Radius:** the role tokens, never `rounded-md` and the like:
  - `rounded-control`: pills (buttons, inputs, badges, tabs)
  - `rounded-field`: textareas, tags inputs
  - `rounded-check`: checkboxes
  - `rounded-item`: menu items
  - `rounded-panel`: popovers, menus
  - `rounded-card`: cards, alerts, tables
  - `rounded-dialog`: dialogs, large panels
  - `rounded-chrome`: the header bar and sidebar panel
  - `rounded-inset`: items inside chrome

  Rows inside a container (menu items, sidebar rows, tabs) are pills, and the container's radius is the row's radius plus its padding: menus are 8px padding around 16px rows in a 24px panel, like the sidebar's 8px around 20px rows in 28px.

- **Surfaces:** `glass` (cards), `glass-thick` (overlays), `glass-thin` (inputs, tab tracks). All surfaces are solid: never use `backdrop-filter` or blur. The `glass-docked` modifier goes next to `glass` for chrome attached to the window's edge (no floating edge or shadow); add a `border-glass-edge` hairline on the side facing the page.
- **Elevation:** `shadow-xs/sm/md/lg`. Buttons with a fill or border use `raised`: a top highlight, a hairline outline and `shadow-xs`, the same three layers `glass-thin` gives inputs. Controls that sit side by side should look equally raised.
- **Motion:** `ease-glass` for most transitions, `ease-spring` for things that open or move into place. Popovers use `popover-motion`. Durations are 150–300ms for color and state, 500ms for spring entrances.
- **Page animation:** opt-in and rare. Use the `intro` utility on the top of a page (a hero) and `reveal` on what comes further down, such as a section or a card. Animate each thing once, as it enters: put the class on the section or on its parts, not both. Never animate text people are reading, and don't loop, except for loading states. For anything custom, keep the content visible with reduced motion and without scroll-animation support.
- **Interaction:** use `focus-ring` and `invalid-ring` (never custom outlines) and `hover:tint` for glass hovers. Only clickable things get hover effects. Pressed buttons scale to 0.97. Disabled means `opacity-40` with the default cursor, never `cursor-not-allowed`. Inputs show 16px text on touch screens (`pointer-coarse:text-body`): under 16px, mobile browsers zoom in on them.
- **Widths:** two tokens, never `max-w-2xl` and the like. `--container-max` for wide layouts (grids, splits, rows of cards; `Section` applies it; for your own wide block use the `page-container` utility, which adds the page's 24px inset outside it) and `--reading-width` for anything in a single centered column (a lone card, a single quote, a list of rows, long text).

## Layout

- **One background per page.** Sections share the page's background: never alternate bands of color to separate them. Space, headings and cards do that. The exception is a single `tone="inverted"` section, such as a closing call to action.
- **One gap per relationship.** Two things with the same relationship get the same gap, everywhere. Before you set a margin or padding, find where that relationship already exists and use its value; never pick a new one. A page's top and bottom padding is a gap too: it matches the gap between the page's top-level sections.
- **Insets take up space.** Give chrome its inset with padding, not with `top-*`, translate or a negative margin, so the content after it starts where the chrome visually ends. Measure gaps from the visible edge (the header bar), not the element's box.
- **Edges line up.** Floating chrome (Header, Sidebar) is inset 12px from the window, and the gap between two pieces of chrome is also 12px.
- **Content keeps its distance from chrome.** Page content (text, cards) sits 48px from chrome beside it, like an open sidebar. The 12px gap is only between two pieces of chrome. With nothing beside it, section content is as wide as a floating header bar, and lines up with what's in a docked one.
- **Surfaces align with chrome's edges, text with its contents.** Cards and code blocks line up with the header bar's edges. Headings and paragraphs on the page sit 8px further in (`px-2`), where the bar's own buttons start. Text inside a card follows the card's padding instead.
- **Corners nest.** An inner shape's radius is the outer radius minus the gap between them (a 28px panel with 8px padding holds 20px items). A radius larger than half an element's height gets clamped by the browser.
- **Heights match the control sizes.** Rows and buttons use the standard heights (40px default) unless there's a reason not to. Buttons in the same bar have the same size and the same inset from the bar's edge.

## Content

- Use real elements (`button`, `a`, `dl`, `h1–h6`). Titles take a `level` prop, so the heading level stays separate from its size.
- Links are always underlined.
- Status messages use `role="status"`; only urgent ones use `role="alert"`.
- Never invent content: no generated initials, placeholder names or default images. A missing avatar means no avatar.
