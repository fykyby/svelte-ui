<script lang="ts">
	import { Popover as PopoverPrimitive } from 'bits-ui';
	import type { ComponentProps } from 'svelte';
	import { COLLISION_PADDING, POPOVER_GAP } from '#lib/internal/floating.js';
	import { cn, type WithoutChildrenOrChild } from '#lib/utils.js';
	import PopoverPortal from './popover-portal.svelte';

	let {
		ref = $bindable(null),
		sideOffset = POPOVER_GAP,
		// Shift or flip to stay 12px inside the window, like floating chrome.
		collisionPadding = COLLISION_PADDING,
		align = 'center',
		portalProps,
		class: className,
		...restProps
	}: PopoverPrimitive.ContentProps & {
		portalProps?: WithoutChildrenOrChild<ComponentProps<typeof PopoverPortal>>;
	} = $props();
</script>

<!-- A panel for anything: a short form, details, settings. Same surface, radius and motion as
     menus and pickers; the compact padding of alerts and toasts, since it holds content rather
     than rows. Stacked content inside is 16px apart. -->
<PopoverPortal {...portalProps}>
	<PopoverPrimitive.Content
		bind:ref
		data-slot="popover-content"
		{sideOffset}
		{collisionPadding}
		{align}
		class={cn(
			'z-50 flex w-72 max-w-(--bits-popover-content-available-width) popover-motion flex-col gap-4 rounded-panel glass-thick p-(--panel-padding) text-subhead text-popover-foreground outline-none',
			className
		)}
		{...restProps}
	/>
</PopoverPortal>
