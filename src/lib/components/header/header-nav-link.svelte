<script lang="ts">
	import type { HTMLAnchorAttributes } from 'svelte/elements';
	import { cn, type WithElementRef } from '#lib/utils.js';
	import { useHeader } from './context.svelte.js';

	let {
		ref = $bindable(null),
		active = false,
		class: className,
		onclick,
		children,
		...restProps
	}: WithElementRef<HTMLAnchorAttributes, HTMLAnchorElement> & {
		/** The current page: highlighted, with aria-current="page". */
		active?: boolean;
	} = $props();

	const header = useHeader();
</script>

<a
	bind:this={ref}
	data-slot="header-nav-link"
	data-active={active || undefined}
	aria-current={active ? 'page' : undefined}
	class={cn(
		'rounded-control px-3.5 py-2 text-subhead whitespace-nowrap text-muted-foreground focus-ring transition-colors duration-200 ease-glass hover:bg-fill hover:text-foreground data-active:font-medium data-active:text-foreground',
		// In the small-screen panel: full-width rows like menu items.
		'group-data-mobile/header-nav:rounded-item group-data-mobile/header-nav:px-3 group-data-mobile/header-nav:hover:bg-fill-strong group-data-mobile/header-nav:data-active:bg-fill-strong',
		className
	)}
	onclick={(e) => {
		onclick?.(e);
		header.menuOpen = false;
	}}
	{...restProps}
>
	{@render children?.()}
</a>
