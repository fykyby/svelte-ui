## Where changes go

Every color, size and shadow in the kit is a CSS variable in `theme.css`. To change one, set it again in your app's main CSS file, after the theme import:

```css
@import 'tailwindcss';
@import '{{package}}/theme.css';

:root {
	--radius: 0.75rem;
}
```

You only list what you change; the rest keeps its default. Don't edit or copy `theme.css` itself, or you'll miss its updates. It has a comment on every group of variables, so open it when you need the full list. The usual shadcn names work (`--primary`, `--card`, `--muted`, `--accent`, `--sidebar`…).

**Set colors for both modes.** Put the light value on `:root` and the dark one on `.dark`. A color set only on `:root` replaces the dark one too, because your CSS comes after the kit's.

## Brand color

`--primary` colors the main buttons, switches, checkboxes and links. In dark mode the focus ring has its own, brighter value, so change that too:

```css
:root {
	--primary: oklch(0.5 0.2 300);
}
.dark {
	--primary: oklch(0.56 0.19 300);
	--ring: oklch(0.65 0.19 300);
}
```

- **Text on it** is `--primary-foreground`, white by default. It needs a contrast of at least 4.5:1, so give a light brand color dark text.
- **Links and colored text** use `--primary-text`, which is mixed from `--primary` for you.
- **Status colors** work the same way: `--success`, `--warning` and `--destructive`.
- **Charts** have five colors of their own, `--chart-1` to `--chart-5`. The first is the default blue, so you may want to match it to your brand.

## Backgrounds and surfaces

The page is `--background` and its text `--foreground`. Cards, tables and headers use `--card`; menus, dialogs and toasts use `--popover`. This makes the neutrals warmer:

```css
:root {
	--background: oklch(0.972 0.006 80);
	--card: oklch(0.985 0.004 80);
	--popover: oklch(0.995 0.002 80);
}
.dark {
	--background: oklch(0.14 0.005 80);
	--card: oklch(0.185 0.006 80);
	--popover: oklch(0.225 0.008 80);
}
```

Keep `--card` and `--popover` opaque, and each a little lighter than the one before it. That step is what sets a card apart from the page, and a menu from the card.

The sidebar follows `--card`. Set `--sidebar` to give it a color of its own.

## Light and dark mode

`ModeWatcher` in the root layout follows the system's setting and remembers what the visitor picks. To let them switch, use `<ThemeToggle.Root />`, or call `toggleTheme()` and `setTheme('light' | 'dark' | 'system')`.

## Corners

`--radius` is 16px by default. Cards, dialogs, menus, text areas and checkboxes all scale with it, so nested corners keep fitting:

```css
:root {
	--radius: 0.5rem;
}
```

Buttons, inputs, badges and tabs are pills at any `--radius`. Their corners are a Tailwind theme value, so change them in `@theme inline` instead:

```css
@theme inline {
	--radius-control: 0.5rem;
}
```

## Fonts

The kit uses the system font on Apple devices and Inter elsewhere. Load your own font, then set it in `@theme inline`. `--font-display` is for titles and `--font-sans` for everything else:

```css
@theme inline {
	--font-sans: 'Geist Variable', system-ui, sans-serif;
	--font-display: 'Geist Variable', system-ui, sans-serif;
}
```

## Text sizes

Each text style has a size, and variables for its line height, letter spacing and, for titles, weight. This makes section titles smaller and bolder:

```css
:root {
	--text-title-1: 2.25rem;
	--text-title-1--line-height: 1.15;
	--text-title-1--font-weight: 700;
}
```

The styles are `display`, `title-1`, `title-2`, `title-3`, `headline`, `lead`, `body`, `callout`, `subhead`, `footnote` and `caption`.

## Spacing and widths

- `--card-padding`: inside cards and dialogs
- `--panel-padding`: inside alerts and toasts, vertical then horizontal
- `--section-y`: above and below each page section
- `--container-max`: the widest a section's content gets
- `--reading-width`: long text and single columns

```css
:root {
	--card-padding: 1.25rem;
	--section-y: clamp(2.5rem, 6vw, 4.5rem);
	--container-max: 72rem;
}
```

## Shadows

All shadows are made from two colors: `--shadow-contact`, tight under the edge, and `--shadow-ambient`, soft around it. For a flat look, make both transparent. Surfaces keep their thin outline:

```css
:root,
.dark {
	--shadow-contact: transparent;
	--shadow-ambient: transparent;
}
```

## One component

For a one-off change, pass `class`. It's merged last, so it wins:

```svelte
<Button.Root class="rounded-item">Save</Button.Root>
```

If you repeat the same classes, wrap the component in one of your own and use that. If you want the change everywhere, look for a variable above first.
