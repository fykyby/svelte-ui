<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { HTMLAttributes } from 'svelte/elements';
	import { Tooltip as TooltipPrimitive } from 'bits-ui';
	import { cn } from '#lib/utils.js';
	import { mergeProps } from '#lib/internal/merge-props.js';
	import TooltipContent from '#lib/components/tooltip/tooltip-content.svelte';
	import { useSidebar } from './context.svelte.js';

	let {
		href,
		isActive = false,
		size = 'default',
		tooltip,
		child,
		class: className,
		onclick,
		children,
		...restProps
	}: HTMLAttributes<HTMLElement> & {
		/** Render a link instead of a button. */
		href?: string;
		/** The current page or section: highlighted, and aria-current="page" on links. */
		isActive?: boolean;
		/** `lg` for rows with a 28px logo or avatar instead of an icon (header, user). */
		size?: 'default' | 'lg';
		/** Shown beside the button while the sidebar is collapsed to icons. */
		tooltip?: string;
		/** Render your own element (e.g. a router link); spread `props` onto it. */
		child?: Snippet<[{ props: Record<string, unknown> }]>;
	} = $props();

	const sidebar = useSidebar();
	const showTooltip = $derived(!!tooltip && sidebar.state === 'collapsed' && !sidebar.isMobile);

	const own = $derived({
		'data-slot': 'sidebar-menu-button',
		'data-active': isActive || undefined,
		'data-size': size,
		'aria-current': isActive && href ? 'page' : undefined,
		href,
		type: href ? undefined : 'button',
		class: cn(
			'flex h-10 w-full min-w-0 items-center gap-2.5 overflow-hidden rounded-inset px-3 text-left text-subhead whitespace-nowrap focus-ring [transition:background-color_200ms_var(--ease-glass),color_200ms_var(--ease-glass),padding_500ms_var(--ease-spring),height_500ms_var(--ease-spring)] hover:bg-sidebar-accent hover:text-sidebar-accent-foreground data-active:bg-sidebar-accent data-active:font-medium data-active:text-sidebar-accent-foreground [&_svg]:size-4 [&_svg]:shrink-0 [&_svg]:text-muted-foreground data-active:[&_svg]:text-foreground [&>span:not([data-slot])]:truncate',
			// lg: a 28px logo/avatar, centered in the 40px circle when collapsed to icons.
			'data-[size=lg]:h-12 data-[size=lg]:px-2.5 group-data-[collapsible=icon]/sidebar:data-[size=lg]:h-10 group-data-[collapsible=icon]/sidebar:data-[size=lg]:px-1.5',
			className
		),
		// Picking a destination closes the mobile sheet.
		onclick: (e: MouseEvent & { currentTarget: EventTarget & HTMLElement }) => {
			onclick?.(e);
			if (!sidebar.isMobile || !sidebar.openMobile) return;
			// A trigger for a menu or popover (e.g. a user menu) opens it, so the sheet stays open.
			if (e.currentTarget.hasAttribute('aria-haspopup')) return;
			// A new tab or a download leaves this page where it is: the browser handles it.
			const target = e.currentTarget.getAttribute('target');
			const leaves = (!target || target === '_self') && !e.currentTarget.hasAttribute('download');
			// Links: close the sheet first, then navigate (see closeAndNavigate).
			if (href && leaves && !e.defaultPrevented && !e.metaKey && !e.ctrlKey && !e.shiftKey) {
				e.preventDefault();
				sidebar.closeAndNavigate(href, e.currentTarget);
			} else {
				sidebar.openMobile = false;
			}
		},
		...restProps
	});
</script>

{#snippet element(props: Record<string, unknown>)}
	{#if child}
		{@render child({ props })}
	{:else if href}
		<a {...props}>{@render children?.()}</a>
	{:else}
		<button {...props}>{@render children?.()}</button>
	{/if}
{/snippet}

<!-- Branch on the tooltip prop only, never on the collapsed state: switching branches would
     rebuild the button, which then skips its padding and height transition. -->
{#if tooltip}
	<TooltipPrimitive.Root disabled={!showTooltip}>
		<TooltipPrimitive.Trigger>
			{#snippet child({ props })}
				{@render element(mergeProps(props, own))}
			{/snippet}
		</TooltipPrimitive.Trigger>
		<TooltipContent side={sidebar.side === 'right' ? 'left' : 'right'}>{tooltip}</TooltipContent>
	</TooltipPrimitive.Root>
{:else}
	{@render element(own)}
{/if}
