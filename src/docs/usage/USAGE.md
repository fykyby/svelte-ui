# Using svelte-ui

A Svelte 5 UI kit for apps and websites: components and full-width page sections, all built on one set of design tokens. This guide is for building an app with the kit. It ships with the package, so it matches the installed version.

**Before you write any markup or styles, read [`DESIGN.md`](DESIGN.md)** next to this file. It holds the design rules (tokens, spacing, radius, surfaces, layout) that keep custom UI consistent with the kit.

## Setup

The kit needs Svelte 5.33 or later and Tailwind CSS v4. Import the theme in the app's main CSS file, after Tailwind:

```css
@import 'tailwindcss';
@import '{{package}}/theme.css';
```

The theme also tells Tailwind to scan the package, so the components' classes are generated. Don't copy them or add the package to `@source` yourself.

In the root layout, add the theme watcher, the toast container and the tooltip provider once:

```svelte
<script>
	import { ModeWatcher, Toast, Tooltip } from '{{package}}';

	let { children } = $props();
</script>

<ModeWatcher synchronousModeChanges disableTransitions={false} />
<Toast.Toaster />
<Tooltip.Provider>
	{@render children()}
</Tooltip.Provider>
```

`synchronousModeChanges` and `disableTransitions={false}` are needed for the Theme toggle's cross-fade.

**Your own colors:** override the tokens after the import. The usual shadcn names work (`--primary`, `--card`, `--popover`, `--secondary`, `--muted`, `--accent`, `--sidebar`…). Set the light values on `:root` and the dark ones on `.dark`:

```css
:root {
	--primary: oklch(0.5 0.2 300);
}
.dark {
	--primary: oklch(0.56 0.19 300);
}
```

Keep `--card` and `--popover` opaque. White text on `--primary` needs a contrast of at least 4.5:1.

**Another language:** wrap the layout's content in `<Strings.Provider strings={{ close: 'Schließen' }}>` to translate the text the kit writes itself. Anything you leave out stays in English. Date inputs also take a `locale`.

## How the components work

- **Everything comes from the package root:** `import { Button, Card, Hero } from '{{package}}'`. Never import from inside the package's folders.
- **Components are namespaces of parts.** Write `<Card.Root>`, `<Card.Title>`, `<Dialog.Trigger>`. Each part is also exported under a full name (`CardTitle`), but use the namespace form.
- **Every part takes `class`,** merged last, so your classes win. Merge your own class lists with `cn` from the package: it treats the named text styles (`text-subhead`…) as font sizes, which a plain `tailwind-merge` doesn't.
- **Interactive parts take a `child` snippet** to render your own element instead, as in Bits UI: `{#snippet child({ props })}<a href="/" {...props}>Home</a>{/snippet}`.
- **Form controls go inside `Field.Root`,** which wires up the label, hint, error message and `aria-invalid` for them. Date inputs take a `name` (`startName` and `endName` for a range) to submit with a form.
- **Titles take a `level` prop** for the heading level. Their size doesn't change with it.
- **Toasts:** call `toast('Saved')`, `toast.success(…)`, `toast.error(…)`, imported from the package.
- **Theme:** `<ThemeToggle.Root />`, or call `toggleTheme()` and `setTheme('light' | 'dark' | 'system')`.

## Sections

Sections are full-width page blocks (Hero, Features, Pricing, CTA…). They all take content the same way:

- **Text** (`eyebrow`, `title`, `description`) is a string, or a snippet for a badge, link or emphasis.
- **Areas of markup** (`actions`, `media`, `brand`) are snippets.
- **Repeated items** (features, plans, posts, questions, footer columns) are typed arrays: `Feature`, `Plan`, `Post`, `Question`, `Stat`, `Testimonial`, `FooterColumn`. An `item` snippet overrides how one renders.
- **Layout is `variant`.** Options that combine with any layout, like a card surface or `reverse`, are their own props.
- **Everything is optional** except what a section can't exist without (a quote, a post's title, a stat's value and label). Leave a part out and nothing renders in its place, so don't pass empty strings or placeholders. A missing avatar or image just isn't shown.
- **Images** in `Post`, `Step` and `GalleryImage` are a URL, or an object with `src` plus `srcset`, `sizes`, `width`, `height`, `loading`, `fetchpriority` or `decoding`. They load lazily. For images visible as the page opens, pass `loading: 'eager'`, or they show up later than they could.

```ts
const post: Post = {
	title: 'Launch day',
	image: {
		src: '/launch-800.webp',
		srcset: '/launch-400.webp 400w, /launch-800.webp 800w',
		sizes: '(min-width: 1024px) 400px, 100vw'
	}
};
```

Stack sections directly; each one brings its own vertical padding. Set `spacing="compact"` for about half of it, like logos right under a hero, or `spacing="none"` to set it yourself. For your own section, build on `Section.Root` and `Section.Header` so it matches.

## Components and sections

Every entry has a working example in [`examples/`](examples), copied from the docs. Read the example before using a component: it shows the parts, props and structure that work. Image URLs in the examples (`/demo/…`) are placeholders; pass your own.

{{index}}
