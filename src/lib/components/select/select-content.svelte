<script lang="ts">
	import { COLLISION_PADDING, POPOVER_GAP } from '#lib/internal/floating.js';
	import { Select as SelectPrimitive } from 'bits-ui';
	import { cn, type WithoutChild } from '#lib/utils.js';
	import type { WithoutChildrenOrChild } from '#lib/utils.js';
	import SelectPortal from './select-portal.svelte';
	import SelectScrollDownButton from './select-scroll-down-button.svelte';
	import SelectScrollUpButton from './select-scroll-up-button.svelte';
	import type { ComponentProps } from 'svelte';
	import { preventStraySelection } from '#lib/internal/prevent-stray-selection.js';

	let {
		ref = $bindable(null),
		class: className,
		sideOffset = POPOVER_GAP,
		// Shift or flip to stay 12px inside the window, like floating chrome.
		collisionPadding = COLLISION_PADDING,
		portalProps,
		children,
		preventScroll = true,
		...restProps
	}: WithoutChild<SelectPrimitive.ContentProps> & {
		portalProps?: WithoutChildrenOrChild<ComponentProps<typeof SelectPortal>>;
	} = $props();

	// Double-clicking the trigger must not select text on the page behind the menu.
	$effect(preventStraySelection);
</script>

<SelectPortal {...portalProps}>
	<SelectPrimitive.Content
		bind:ref
		{sideOffset}
		{collisionPadding}
		{preventScroll}
		data-slot="select-content"
		class={cn(
			'relative z-50 max-h-(--bits-select-content-available-height) min-w-[max(10rem,var(--bits-select-anchor-width))] popover-motion overflow-x-hidden overflow-y-auto rounded-panel glass-thick p-2 text-popover-foreground outline-none',
			className
		)}
		{...restProps}
	>
		<SelectScrollUpButton />
		<SelectPrimitive.Viewport class={cn('h-(--bits-select-anchor-height) w-full scroll-my-1.5')}>
			{@render children?.()}
		</SelectPrimitive.Viewport>
		<SelectScrollDownButton />
	</SelectPrimitive.Content>
</SelectPortal>
