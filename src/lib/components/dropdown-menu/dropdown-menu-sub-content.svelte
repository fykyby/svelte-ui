<script lang="ts">
	import { COLLISION_PADDING, MENU_PADDING, POPOVER_GAP } from '#lib/internal/floating.js';
	import { DropdownMenu as DropdownMenuPrimitive } from 'bits-ui';
	import { cn, type WithoutChildrenOrChild } from '#lib/utils.js';
	import DropdownMenuPortal from './dropdown-menu-portal.svelte';
	import type { ComponentProps } from 'svelte';

	let {
		ref = $bindable(null),
		class: className,
		align = 'start',
		// The submenu opens from a row 8px inside the parent menu. Its element starts at the parent's
		// edge and holds the visible panel POPOVER_GAP in from each side, so the gap belongs to the
		// submenu: Bits UI closes a submenu when the pointer stalls for 100ms on the way to it, and
		// a pointer in the gap is already inside it. Its first row lines up with the row it opened from.
		sideOffset = MENU_PADDING,
		alignOffset = -MENU_PADDING,
		// 12px from the window's edge to the visible panel, like every popover.
		collisionPadding = {
			top: COLLISION_PADDING,
			bottom: COLLISION_PADDING,
			left: COLLISION_PADDING - POPOVER_GAP,
			right: COLLISION_PADDING - POPOVER_GAP
		},
		portalProps,
		children,
		...restProps
	}: DropdownMenuPrimitive.SubContentProps & {
		portalProps?: WithoutChildrenOrChild<ComponentProps<typeof DropdownMenuPortal>>;
	} = $props();

	// Bits UI flips a submenu to the other side when it doesn't fit, but never slides it sideways.
	// With no room on either side it would run off the window, so slide it in, over the parent
	// menu if need be, until its panel is 12px from the window's edge like every popover. Bits UI
	// positions the wrapper around the submenu; measure that each time it moves.
	let slide = $state(0);
	$effect(() => {
		const wrapper = ref?.parentElement;
		if (!wrapper) return;
		const fit = () => {
			const { left, right } = wrapper.getBoundingClientRect();
			const room = document.documentElement.clientWidth;
			// The panel sits POPOVER_GAP inside the wrapper on each side.
			const min = COLLISION_PADDING - POPOVER_GAP;
			const max = room - COLLISION_PADDING + POPOVER_GAP;
			slide = left < min ? min - left : right > max ? max - right : 0;
		};
		fit();
		const observer = new MutationObserver(fit);
		observer.observe(wrapper, { attributes: true, attributeFilter: ['style'] });
		return () => observer.disconnect();
	});
</script>

<DropdownMenuPortal {...portalProps}>
	<DropdownMenuPrimitive.SubContent
		bind:ref
		data-slot="dropdown-menu-sub-content"
		{align}
		{sideOffset}
		{alignOffset}
		{collisionPadding}
		class="z-50 popover-motion px-(--popover-gap) outline-none"
		style="--popover-gap: {POPOVER_GAP}px; position: relative; left: {slide}px"
		{...restProps}
	>
		<div
			class={cn(
				'min-w-40 overflow-hidden rounded-panel glass-thick p-2 text-popover-foreground',
				className
			)}
		>
			{@render children?.()}
		</div>
	</DropdownMenuPrimitive.SubContent>
</DropdownMenuPortal>
