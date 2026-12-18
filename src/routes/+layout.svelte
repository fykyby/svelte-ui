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

<!-- toggleTheme() cross-fades the page with a view transition: mode-watcher must apply the
     class synchronously, inside the transition's callback. theme.css pauses transitions during the
     fade itself, except the toggle's icons; mode-watcher's own pause would stop those too. -->
<ModeWatcher synchronousModeChanges disableTransitions={false} />
<Toast.Toaster />
<Tooltip.Provider>
	{@render children()}
</Tooltip.Provider>
