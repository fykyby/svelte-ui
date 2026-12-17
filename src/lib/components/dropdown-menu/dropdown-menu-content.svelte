<script lang="ts">
	import { COLLISION_PADDING, POPOVER_GAP } from '#lib/internal/floating.js';
	import { DropdownMenu as DropdownMenuPrimitive } from 'bits-ui';
	import { cn, type WithoutChildrenOrChild } from '#lib/utils.js';
	import DropdownMenuPortal from './dropdown-menu-portal.svelte';
	import type { ComponentProps } from 'svelte';
	import { preventStraySelection } from '#lib/internal/prevent-stray-selection.js';

	let {
		ref = $bindable(null),
		sideOffset = POPOVER_GAP,
		// Shift or flip to stay 12px inside the window, like floating chrome.
		collisionPadding = COLLISION_PADDING,
		align = 'start',
		portalProps,
		class: className,
		...restProps
	}: DropdownMenuPrimitive.ContentProps & {
		portalProps?: WithoutChildrenOrChild<ComponentProps<typeof DropdownMenuPortal>>;
	} = $props();

	// Double-clicking the trigger must not select text on the page behind the menu.
	$effect(preventStraySelection);
</script>

<DropdownMenuPortal {...portalProps}>
	<DropdownMenuPrimitive.Content
		bind:ref
		data-slot="dropdown-menu-content"
		{sideOffset}
		{collisionPadding}
		{align}
		class={cn(
			'z-50 max-h-(--bits-dropdown-menu-content-available-height) min-w-48 popover-motion overflow-x-hidden overflow-y-auto rounded-panel glass-thick p-2 text-popover-foreground outline-none',
			className
		)}
		{...restProps}
	/>
</DropdownMenuPortal>
