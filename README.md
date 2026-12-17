# svelte-ui

A UI kit for Svelte 5 apps and websites with a calm, minimal glass style, generous spacing and soft depth. It works in light and dark mode.

It's built on [shadcn-svelte](https://shadcn-svelte.com) and [Bits UI](https://bits-ui.com), styled with Tailwind CSS v4. It has components and full-width page sections, all built on one set of design tokens.

## Usage

The kit needs Svelte 5 and Tailwind CSS v4. Import the theme in your app's CSS:

```css
@import 'tailwindcss';
@import 'svelte-ui/theme.css';
```

Then use the components:

```svelte
<script>
	import { Button } from 'svelte-ui';
</script>

<Button.Root>Save</Button.Root>
```

## Development

```sh
npm install
npm run dev
```

The dev server shows the docs: every component with a live preview and its code.

## License

[MIT](LICENSE.md)
