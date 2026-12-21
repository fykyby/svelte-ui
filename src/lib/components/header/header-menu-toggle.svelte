<script lang="ts">
	import MenuIcon from '@lucide/svelte/icons/menu';
	import XIcon from '@lucide/svelte/icons/x';
	import type { HTMLButtonAttributes } from 'svelte/elements';
	import { buttonVariants } from '#lib/components/button/variants.js';
	import { cn, type WithElementRef } from '#lib/utils.js';
	import IconSwap from '#lib/components/icon-swap/icon-swap.svelte';
	import { useHeader } from './context.svelte.js';
	import { useStrings } from '#lib/components/strings/context.js';

	let {
		ref = $bindable(null),
		class: className,
		onclick,
		...restProps
	}: WithElementRef<HTMLButtonAttributes, HTMLButtonElement> = $props();

	const strings = useStrings();

	const header = useHeader();
</script>

<!-- Opens the nav panel while the bar is narrower than 48rem; hidden once the links fit in the bar. -->
<button
	bind:this={ref}
	type="button"
	data-slot="header-menu-toggle"
	aria-label={header.menuOpen ? strings.closeMenu : strings.openMenu}
	aria-expanded={header.menuOpen}
	aria-controls={header.menuId}
	class={cn(buttonVariants({ variant: 'ghost', size: 'icon' }), '@3xl/header:hidden', className)}
	onclick={(e) => {
		onclick?.(e);
		header.menuOpen = !header.menuOpen;
	}}
	{...restProps}
>
	<IconSwap active={header.menuOpen}>
		{#snippet icon()}<MenuIcon />{/snippet}
		{#snippet activeIcon()}<XIcon />{/snippet}
	</IconSwap>
</button>
