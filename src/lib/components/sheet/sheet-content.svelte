<script lang="ts">
	import { Dialog as DialogPrimitive } from 'bits-ui';
	import XIcon from '@lucide/svelte/icons/x';
	import type { ComponentProps, Snippet } from 'svelte';
	import { Button } from '#lib/components/button/index.js';
	import DialogOverlay from '#lib/components/dialog/dialog-overlay.svelte';
	import DialogPortal from '#lib/components/dialog/dialog-portal.svelte';
	import { cn, type WithoutChildrenOrChild } from '#lib/utils.js';
	import { useStrings } from '#lib/components/strings/context.js';

	let {
		ref = $bindable(null),
		side = 'right',
		floating = false,
		class: className,
		portalProps,
		children,
		showCloseButton = true,
		...restProps
	}: WithoutChildrenOrChild<DialogPrimitive.ContentProps> & {
		/** The window edge it slides in from. */
		side?: 'top' | 'right' | 'bottom' | 'left';
		/** Inset 12px from the window with rounded corners, like a floating Sidebar. Docked, it
		 * sits flush against its edge. */
		floating?: boolean;
		portalProps?: WithoutChildrenOrChild<ComponentProps<typeof DialogPortal>>;
		children: Snippet;
		showCloseButton?: boolean;
	} = $props();

	const strings = useStrings();

	const sides = {
		top: 'inset-x-0 top-0 max-h-[85svh] data-open:slide-in-from-top data-closed:slide-out-to-top',
		right:
			'inset-y-0 right-0 w-(--sheet-width) max-w-[85vw] data-open:slide-in-from-right data-closed:slide-out-to-right',
		bottom:
			'inset-x-0 bottom-0 max-h-[85svh] data-open:slide-in-from-bottom data-closed:slide-out-to-bottom',
		left: 'inset-y-0 left-0 w-(--sheet-width) max-w-[85vw] data-open:slide-in-from-left data-closed:slide-out-to-left'
	};
	// Docked, the hairline faces the page.
	const edges = { top: 'border-b', right: 'border-l', bottom: 'border-t', left: 'border-r' };
</script>

<!-- A panel that slides in from an edge, over the page: filters, settings, details. Inside, it is
     laid out like a Dialog: Header, content, Footer, 28px apart, with the close button beside the
     title. It moves like the Sidebar's mobile sheet. The panel spans its edge, but what's in it is
     one column at the reading width, centered: on a wide window a top or bottom sheet keeps its
     lines and fields readable, with the close button at the column's corner. -->
<DialogPortal {...portalProps}>
	<DialogOverlay />
	<DialogPrimitive.Content
		bind:ref
		data-slot="sheet-content"
		data-side={side}
		class={cn(
			'fixed z-50 flex outline-none data-open:animate-in data-open:duration-500 data-open:ease-spring data-closed:animate-out data-closed:duration-200 data-closed:ease-glass',
			sides[side],
			floating && 'p-3'
		)}
		{...restProps}
	>
		<div
			class={cn(
				'flex min-h-0 w-full flex-col overflow-y-auto p-(--card-padding) text-subhead text-popover-foreground',
				floating ? 'rounded-chrome glass-thick' : [edges[side], 'border-glass-edge glass-thick']
			)}
		>
			<div
				class={cn(
					// The Footer sits at the bottom of a tall sheet.
					'relative mx-auto flex w-full max-w-(--reading-width) flex-1 flex-col gap-(--card-padding) [&>[data-slot=dialog-footer]]:mt-auto',
					// Room for the close button, as in Dialog.
					showCloseButton && '**:data-[slot=dialog-title]:pr-11',
					className
				)}
			>
				{@render children?.()}
				{#if showCloseButton}
					<DialogPrimitive.Close data-slot="sheet-close">
						{#snippet child({ props })}
							<!-- Beside the title, as in a Dialog: 4px above the column's top. -->
							<Button variant="secondary" class="absolute -top-1 right-0" size="icon-sm" {...props}>
								<XIcon />
								<span class="sr-only">{strings.close}</span>
							</Button>
						{/snippet}
					</DialogPrimitive.Close>
				{/if}
			</div>
		</div>
	</DialogPrimitive.Content>
</DialogPortal>
