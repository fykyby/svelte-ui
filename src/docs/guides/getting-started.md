## Install

The kit needs Svelte 5.33 or later and Tailwind CSS v4.

```sh
npm install {{package}}
```

## Import the theme

Import the theme in the app's main CSS file, after Tailwind:

```css
@import 'tailwindcss';
@import '{{package}}/theme.css';
```

The theme also tells Tailwind to scan the package, so the components' classes are generated. Don't copy them or add the package to `@source` yourself.

## Set up the root layout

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

## Use a component

```svelte
<script>
	import { Button } from '{{package}}';
</script>

<Button.Root>Save</Button.Root>
```
