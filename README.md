# svelte-ui

A UI kit for Svelte 5 apps and websites with a calm, minimal glass style, generous spacing and soft depth. It works in light and dark mode.

It's built on [shadcn-svelte](https://shadcn-svelte.com) and [Bits UI](https://bits-ui.com), styled with Tailwind CSS v4. It has components and full-width page sections, all built on one set of design tokens.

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

Then use the components:

```svelte
<script>
	import { Button } from '@fykyby/svelte-ui';
</script>

<Button.Root>Save</Button.Root>
```

## Guides

Two guides ship with the package, for people and AI agents building with it:

- [`DESIGN.md`](src/lib/DESIGN.md): the design rules (tokens, spacing, radius, surfaces, layout) that keep your own UI consistent with the kit.
- `USAGE.md`: setup, how the components and sections take their props, and an index of everything with a working example for each. It's generated when the package is built.

In an app, find them in `node_modules/@fykyby/svelte-ui/dist/`.

## Development

```sh
npm install
npm run dev
```

The dev server shows the docs: every component with a live preview and its code.

## License

[MIT](LICENSE.md)
