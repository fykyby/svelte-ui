# fykyby/svelte-ui

A UI kit for Svelte 5 apps and websites with a calm, minimal style, generous spacing and soft depth. It works in light and dark mode.

It's built on [shadcn-svelte](https://shadcn-svelte.com) and [Bits UI](https://bits-ui.com), styled with Tailwind CSS v4. It has components and full-width page sections, all built on one set of design tokens.

**[Documentation](https://fykyby.github.io/svelte-ui/)**: guides, and every component with a live example, its code and its props.

## Usage

The kit needs Svelte 5.33 or later and Tailwind CSS v4.

```sh
npm install @fykyby/svelte-ui
```

Import the theme in your app's CSS:

```css
@import 'tailwindcss';
@import '@fykyby/svelte-ui/theme.css';
```

Add the theme watcher, the toast container and the tooltip provider to your root layout, once:

```svelte
<script>
	import { ModeWatcher, Toast, Tooltip } from '@fykyby/svelte-ui';

	let { children } = $props();
</script>

<ModeWatcher synchronousModeChanges disableTransitions={false} />
<Toast.Toaster />
<Tooltip.Provider>
	{@render children()}
</Tooltip.Provider>
```

Then use the components and sections:

```svelte
<script>
	import { Button, Hero } from '@fykyby/svelte-ui';
</script>

<Hero.Root title="Plan your week" description="One calm place for your tasks and notes.">
	{#snippet actions()}
		<Button.Root size="lg" href="/signup">Get started</Button.Root>
	{/snippet}
</Hero.Root>
```

## Customization

Every color, size and shadow is a CSS variable. Set the ones you want to change after the theme import:

```css
:root {
	--primary: oklch(0.5 0.2 300);
}
.dark {
	--primary: oklch(0.56 0.19 300);
	--ring: oklch(0.65 0.19 300);
}
```

The [customization guide](https://fykyby.github.io/svelte-ui/docs/guides/customization) covers colors, corners, fonts, text sizes, spacing and shadows.

## Guides in the package

Two guides ship with the package, for people and AI agents building with it:

- [`DESIGN.md`](src/lib/DESIGN.md): the design rules (tokens, spacing, radius, surfaces, layout) that keep your own UI consistent with the kit.
- `USAGE.md`: the guides from the docs, and an index of every component and section with a working example for each. It's generated when the package is built.

In an app, find them in `node_modules/@fykyby/svelte-ui/dist/`. The [AI agents guide](https://fykyby.github.io/svelte-ui/docs/guides/ai-agents) shows how to point an agent at them.

## Development

```sh
npm install
npm run dev
```

The dev server shows the docs. `npm run build` builds them as a static site in `build/`, and every push to `main` publishes them to GitHub Pages.

Before you commit, run `npm run format` (Prettier), `npm run check` (types), `npm run lint` and `npm run build`.

## License

[MIT](LICENSE.md). Some components are based on [shadcn-svelte](https://github.com/huntabyte/shadcn-svelte) and have since been modified.
