<script lang="ts">
	import PanelLeftIcon from '@lucide/svelte/icons/panel-left';
	import PanelRightIcon from '@lucide/svelte/icons/panel-right';
	import type { HTMLButtonAttributes } from 'svelte/elements';
	import { buttonVariants } from '#lib/components/button/variants.js';
	import { cn, type WithElementRef } from '#lib/utils.js';
	import { useSidebar } from './context.svelte.js';
	import { useStrings } from '#lib/components/strings/context.js';

	let {
		ref = $bindable(null),
		class: className,
		onclick,
		children,
		...restProps
	}: WithElementRef<HTMLButtonAttributes, HTMLButtonElement> = $props();

	const strings = useStrings();

	const sidebar = useSidebar();
</script>

<button
	bind:this={ref}
	type="button"
	data-slot="sidebar-trigger"
	aria-label={strings.toggleSidebar}
	aria-expanded={sidebar.isMobile ? sidebar.openMobile : sidebar.open}
	class={cn(buttonVariants({ variant: 'ghost', size: 'icon' }), className)}
	onclick={(e) => {
		onclick?.(e);
		sidebar.toggle();
	}}
	{...restProps}
>
	{#if children}{@render children()}{:else if sidebar.side === 'right'}<PanelRightIcon
		/>{:else}<PanelLeftIcon />{/if}
</button>
