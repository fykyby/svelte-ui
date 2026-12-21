<script lang="ts">
	import { Dialog as DialogPrimitive } from 'bits-ui';
	import XIcon from '@lucide/svelte/icons/x';
	import type { HTMLAttributes } from 'svelte/elements';
	import { buttonVariants } from '#lib/components/button/variants.js';
	import { cn, type WithElementRef } from '#lib/utils.js';
	import { useSidebar } from './context.svelte.js';
	import { useStrings } from '#lib/components/strings/context.js';

	let {
		ref = $bindable(null),
		collapsible = 'icon',
		floating = false,
		side = 'left',
		label,
		class: className,
		children,
		...restProps
	}: WithElementRef<HTMLAttributes<HTMLElement>> & {
		/** When collapsed: `icon` keeps a rail of icons, `offcanvas` hides it, `none` never collapses. */
		collapsible?: 'icon' | 'offcanvas' | 'none';
		/** A floating glass panel inset 12px from the window. Off (the default), it's docked to the window's edge. */
		floating?: boolean;
		/**
		 * The window edge it sits on. Wherever it is in your markup, it's drawn on this side, and
		 * the mobile sheet slides in from it.
		 */
		side?: 'left' | 'right';
		/** Accessible name of the sidebar. */
		label?: string;
	} = $props();

	const strings = useStrings();

	const sidebar = useSidebar();
	const collapsed = $derived(collapsible !== 'none' && sidebar.state === 'collapsed');
	$effect.pre(() => {
		sidebar.iconRail = !sidebar.isMobile && collapsed && collapsible === 'icon';
		sidebar.side = side;
	});

	// The glass surface in the sidebar's own colors.
	const panel =
		'flex h-full flex-col overflow-hidden text-sidebar-foreground [--glass-bg:var(--sidebar)] [--ring:var(--sidebar-ring)]';
	// Docked, the edge line faces the page.
	const dockedEdge = $derived(side === 'right' ? 'border-l' : 'border-r');
</script>

{#if sidebar.isMobile}
	<!-- Mobile: a sheet that slides in from its side. -->
	<DialogPrimitive.Root
		bind:open={sidebar.openMobile}
		onOpenChangeComplete={(open) => {
			if (!open) sidebar.followPending();
		}}
	>
		<DialogPrimitive.Portal>
			<DialogPrimitive.Overlay
				class="fixed inset-0 z-50 bg-overlay data-open:animate-in data-open:duration-300 data-open:ease-glass data-open:fade-in-0 data-closed:animate-out data-closed:duration-200 data-closed:ease-glass data-closed:fade-out-0"
			/>
			<DialogPrimitive.Content
				data-slot="sidebar"
				data-mobile="true"
				data-floating={floating}
				data-side={side}
				style={sidebar.vars}
				class={cn(
					'group/sidebar fixed inset-y-0 z-50 w-(--sidebar-width) max-w-[85vw] outline-none data-open:animate-in data-open:duration-500 data-open:ease-spring data-closed:animate-out data-closed:duration-200 data-closed:ease-glass',
					side === 'right'
						? 'right-0 data-open:slide-in-from-right data-closed:slide-out-to-right'
						: 'left-0 data-open:slide-in-from-left data-closed:slide-out-to-left',
					floating && 'p-3'
				)}
			>
				<DialogPrimitive.Title class="sr-only">{label ?? strings.sidebar}</DialogPrimitive.Title>
				<div
					class={cn(
						panel,
						floating
							? 'rounded-chrome glass'
							: [dockedEdge, 'border-sidebar-border glass glass-docked']
					)}
				>
					<!-- Close sits 8px into the panel's outer corner: where a Header's Trigger sits in its bar. -->
					<div class={cn('flex shrink-0 px-2 pt-2', side === 'right' && 'justify-end')}>
						<DialogPrimitive.Close
							aria-label={strings.closeSidebar}
							class={buttonVariants({ variant: 'ghost', size: 'icon' })}
						>
							<XIcon />
						</DialogPrimitive.Close>
					</div>
					{@render children?.()}
				</div>
			</DialogPrimitive.Content>
		</DialogPrimitive.Portal>
	</DialogPrimitive.Root>
{:else}
	<aside
		bind:this={ref}
		data-slot="sidebar"
		data-state={collapsed ? 'collapsed' : 'expanded'}
		data-collapsible={collapsed ? collapsible : ''}
		data-floating={floating}
		data-side={side}
		aria-label={label ?? strings.sidebar}
		class={cn(
			// The server doesn't know the window's width and always draws this one: keep it hidden on
			// phones until the sheet takes over.
			'max-md:hidden!',
			// order-last puts a right sidebar after the page, wherever it is in the markup. justify-end
			// keeps its panel on the window's edge while offcanvas shrinks it, so it slides out that way.
			'data-[side=right]:order-last data-[side=right]:flex data-[side=right]:justify-end',
			'group/sidebar sticky top-0 h-svh w-(--sidebar-width) shrink-0 transition-[width,padding] duration-500 ease-spring',
			'data-[collapsible=offcanvas]:w-0 data-[collapsible=offcanvas]:overflow-hidden',
			floating
				? // p-3: the same 12px inset as the Header, so their edges line up.
					'p-3 data-[collapsible=icon]:w-(--sidebar-width-icon) data-[collapsible=offcanvas]:px-0'
				: // Docked, the rail is just the panel: the icon width without the 12px insets, plus
					// 1px for the edge line, so the icon buttons stay 40px.
					'data-[collapsible=icon]:w-[calc(var(--sidebar-width-icon)-1.5rem+1px)]',
			className
		)}
		{...restProps}
	>
		<div
			class={cn(
				panel,
				'w-full transition-opacity duration-300 ease-glass group-data-[collapsible=offcanvas]/sidebar:opacity-0',
				floating
					? // Collapsed to icons the panel is 56px wide, so its 28px radius makes an exact stadium.
						'rounded-chrome glass group-data-[collapsible=offcanvas]/sidebar:w-[calc(var(--sidebar-width)-1.5rem)]'
					: [
							dockedEdge,
							'border-sidebar-border glass glass-docked group-data-[collapsible=offcanvas]/sidebar:w-(--sidebar-width)'
						]
			)}
		>
			{@render children?.()}
		</div>
	</aside>
{/if}
