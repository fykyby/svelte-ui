<script lang="ts">
	import { COLLISION_PADDING } from '#lib/internal/floating.js';
	import { Tooltip as TooltipPrimitive } from 'bits-ui';
	import { cn } from '#lib/utils.js';
	import type { WithoutChildrenOrChild } from '#lib/utils.js';
	import TooltipPortal from './tooltip-portal.svelte';
	import type { ComponentProps } from 'svelte';

	let {
		ref = $bindable(null),
		class: className,
		sideOffset = 8,
		// Shift or flip to stay 12px inside the window, like floating chrome.
		collisionPadding = COLLISION_PADDING,
		side = 'top',
		children,
		arrowClasses,
		portalProps,
		...restProps
	}: TooltipPrimitive.ContentProps & {
		arrowClasses?: string;
		portalProps?: WithoutChildrenOrChild<ComponentProps<typeof TooltipPortal>>;
	} = $props();
</script>

<TooltipPortal {...portalProps}>
	<TooltipPrimitive.Content
		bind:ref
		data-slot="tooltip-content"
		{sideOffset}
		{collisionPadding}
		{side}
		class={cn(
			'z-50 inline-flex w-fit max-w-xs popover-motion items-center gap-1.5 rounded-control glass-thick px-3 py-1.5 text-caption font-medium text-popover-foreground',
			className
		)}
		{...restProps}
	>
		{@render children?.()}
	</TooltipPrimitive.Content>
</TooltipPortal>
