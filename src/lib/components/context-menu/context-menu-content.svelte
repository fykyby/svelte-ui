<script lang="ts">
	import { ContextMenu as ContextMenuPrimitive } from 'bits-ui';
	import { COLLISION_PADDING, POPOVER_GAP } from '#lib/internal/floating.js';
	import { preventStraySelection } from '#lib/internal/prevent-stray-selection.js';
	import { cn } from '#lib/utils.js';

	let {
		ref = $bindable(null),
		// Measured from the pointer.
		sideOffset = POPOVER_GAP,
		collisionPadding = COLLISION_PADDING,
		onOpenAutoFocus,
		class: className,
		...restProps
	}: ContextMenuPrimitive.ContentProps = $props();

	// Double-clicking beside the menu must not select text on the page behind it.
	$effect(preventStraySelection);

	// Focus the menu once it is in place, without scrolling, as Menubar does.
	function focusOnOpen(e: Event) {
		onOpenAutoFocus?.(e);
		if (e.defaultPrevented) return;
		e.preventDefault();
		requestAnimationFrame(() => ref?.focus({ preventScroll: true }));
	}
</script>

<!-- The same panel as DropdownMenu.Content; fill it with DropdownMenu's items. -->
<ContextMenuPrimitive.Portal>
	<ContextMenuPrimitive.Content
		bind:ref
		data-slot="context-menu-content"
		{sideOffset}
		{collisionPadding}
		onOpenAutoFocus={focusOnOpen}
		class={cn(
			'z-50 max-h-(--bits-context-menu-content-available-height) min-w-48 popover-motion overflow-x-hidden overflow-y-auto rounded-panel glass-thick p-2 text-popover-foreground outline-none',
			className
		)}
		{...restProps}
	/>
</ContextMenuPrimitive.Portal>
