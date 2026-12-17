<script lang="ts">
	import { Combobox as ComboboxPrimitive } from 'bits-ui';
	import { COLLISION_PADDING, POPOVER_GAP } from '#lib/internal/floating.js';
	import { cn, type WithoutChild } from '#lib/utils.js';

	let {
		ref = $bindable(null),
		sideOffset = POPOVER_GAP,
		collisionPadding = COLLISION_PADDING,
		class: className,
		children,
		...restProps
	}: WithoutChild<ComboboxPrimitive.ContentProps> = $props();
</script>

<!-- Select.Content's panel, as wide as the input. Fill it with Select's items. -->
<ComboboxPrimitive.Portal>
	<ComboboxPrimitive.Content
		bind:ref
		{sideOffset}
		{collisionPadding}
		data-slot="combobox-content"
		class={cn(
			'relative z-50 max-h-[min(20rem,var(--bits-combobox-content-available-height))] w-(--bits-combobox-anchor-width) min-w-40 popover-motion overflow-x-hidden overflow-y-auto rounded-panel glass-thick p-2 text-popover-foreground outline-none',
			className
		)}
		{...restProps}
	>
		<ComboboxPrimitive.Viewport>
			{@render children?.()}
		</ComboboxPrimitive.Viewport>
	</ComboboxPrimitive.Content>
</ComboboxPrimitive.Portal>
