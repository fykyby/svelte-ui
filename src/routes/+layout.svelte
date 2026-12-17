<script lang="ts">
	import './layout.css';
	import favicon from '#lib/assets/favicon.svg';
	import { ModeWatcher } from 'mode-watcher';
	import { Toast, Tooltip } from '#lib';
	import type { LayoutProps } from './$types';

	let { children }: LayoutProps = $props();
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
	<title>svelte-ui: components</title>
</svelte:head>

<!-- toggleTheme() manages the color fade itself, so mode-watcher must not suppress transitions,
     and must apply the class synchronously. -->
<ModeWatcher disableTransitions={false} synchronousModeChanges />
<Toast.Toaster />
<Tooltip.Provider>
	{@render children()}
</Tooltip.Provider>
