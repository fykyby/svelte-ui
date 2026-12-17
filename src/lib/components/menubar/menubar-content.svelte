<script lang="ts">
	import { Menubar as MenubarPrimitive } from 'bits-ui';
	import { COLLISION_PADDING, POPOVER_GAP } from '#lib/internal/floating.js';
	import { preventStraySelection } from '#lib/internal/prevent-stray-selection.js';
	import { cn } from '#lib/utils.js';

	let {
		ref = $bindable(null),
		// The gap is measured from the bar, and the trigger sits 4px inside it.
		sideOffset = POPOVER_GAP + 4,
		collisionPadding = COLLISION_PADDING,
		align = 'start',
		onOpenAutoFocus,
		class: className,
		...restProps
	}: MenubarPrimitive.ContentProps = $props();

	// Double-clicking a trigger must not select text on the page behind the menu.
	$effect(preventStraySelection);

	// Bits UI focuses the menu before it is placed, so the browser scrolls to the page's top.
	// Focus it once it is in place, without scrolling, like DropdownMenu does.
	function focusOnOpen(e: Event) {
		onOpenAutoFocus?.(e);
		if (e.defaultPrevented) return;
		e.preventDefault();
		requestAnimationFrame(() => ref?.focus({ preventScroll: true }));
	}
</script>

<!-- The same panel as DropdownMenu.Content; fill it with DropdownMenu's items. -->
<MenubarPrimitive.Portal>
	<MenubarPrimitive.Content
		bind:ref
		data-slot="menubar-content"
		{sideOffset}
		{collisionPadding}
		{align}
		onOpenAutoFocus={focusOnOpen}
		class={cn(
			'z-50 max-h-(--bits-menubar-content-available-height) min-w-48 popover-motion overflow-x-hidden overflow-y-auto rounded-panel glass-thick p-2 text-popover-foreground outline-none',
			className
		)}
		{...restProps}
	/>
</MenubarPrimitive.Portal>
