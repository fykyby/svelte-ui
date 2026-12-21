<script lang="ts">
	import type { HTMLButtonAttributes } from 'svelte/elements';
	import SunIcon from '@lucide/svelte/icons/sun';
	import MoonIcon from '@lucide/svelte/icons/moon';
	import {
		buttonVariants,
		type ButtonSize,
		type ButtonVariant
	} from '#lib/components/button/variants.js';
	import { cn, type WithElementRef } from '#lib/utils.js';
	import { toggleTheme } from '#lib/theme-mode.js';
	import IconSwap from '#lib/components/icon-swap/icon-swap.svelte';
	import { useStrings } from '#lib/components/strings/context.js';

	type Props = Omit<WithElementRef<HTMLButtonAttributes, HTMLButtonElement>, 'children'> & {
		variant?: ButtonVariant;
		size?: ButtonSize;
		/** Accessible name and tooltip. */
		label?: string;
	};

	let {
		ref = $bindable(null),
		variant = 'ghost',
		size = 'icon',
		label,
		class: className,
		onclick,
		...restProps
	}: Props = $props();

	const strings = useStrings();

	let icons = $state<HTMLElement | null>(null);
</script>

<!--
	Switches between light and dark with a page cross-fade (see toggleTheme).
	Needs <ModeWatcher synchronousModeChanges disableTransitions={false} /> in the app's layout.
	Call event.preventDefault() in your own onclick to stop the switch.
-->
<button
	bind:this={ref}
	type="button"
	data-slot="theme-toggle"
	aria-label={label ?? strings.toggleTheme}
	title={label ?? strings.toggleTheme}
	class={cn(buttonVariants({ variant, size }), className)}
	onclick={(event) => {
		onclick?.(event);
		if (!event.defaultPrevented) toggleTheme(icons);
	}}
	{...restProps}
>
	<!-- Follows the dark class in CSS, so the right icon shows before any script runs. The icons
	     keep animating through the page's cross-fade (see toggleTheme). -->
	<IconSwap bind:ref={icons} active="dark">
		{#snippet icon()}<SunIcon />{/snippet}
		{#snippet activeIcon()}<MoonIcon />{/snippet}
	</IconSwap>
</button>
