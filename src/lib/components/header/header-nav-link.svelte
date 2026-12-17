<script lang="ts">
	import type { NavigationMenu as NavigationMenuPrimitive } from 'bits-ui';
	import type { HTMLAnchorAttributes } from 'svelte/elements';
	import * as NavigationMenu from '#lib/components/navigation-menu/index.js';
	import { cn, type WithElementRef } from '#lib/utils.js';
	import { useHeader, useHeaderNavPlace } from './context.svelte.js';
	import { panelRow } from './variants.js';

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
	const place = $derived(useHeaderNavPlace());
	// The same anchor attributes, as the bar's NavigationMenu.Link takes them.
	const linkProps = $derived({ ...restProps, onclick } as NavigationMenuPrimitive.LinkProps);
</script>

<!-- A top-level link: a pill in the bar, beside NavMenu triggers; a row in the small-screen panel. -->
{#if place === 'panel'}
	<a
		bind:this={ref}
		data-slot="header-nav-link"
		data-active={active || undefined}
		aria-current={active ? 'page' : undefined}
		class={cn(panelRow, className)}
		onclick={(e) => {
			onclick?.(e);
			header.menuOpen = false;
		}}
		{...restProps}
	>
		{@render children?.()}
	</a>
{:else}
	<NavigationMenu.Item>
		<NavigationMenu.Link
			bind:ref
			variant="top"
			data-slot="header-nav-link"
			{active}
			aria-current={active ? 'page' : undefined}
			class={className}
			{...linkProps}
		>
			{@render children?.()}
		</NavigationMenu.Link>
	</NavigationMenu.Item>
{/if}
