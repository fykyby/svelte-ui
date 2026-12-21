<script lang="ts">
	import ChevronDownIcon from '@lucide/svelte/icons/chevron-down';
	import type { HTMLAttributes } from 'svelte/elements';
	import { cn, type WithElementRef } from '#lib/utils.js';
	import { useSidebar, useSidebarGroup } from './context.svelte.js';

	let {
		ref = $bindable(null),
		size = 'default',
		class: className,
		children,
		...restProps
	}: WithElementRef<HTMLAttributes<HTMLElement>> & {
		/**
		 * `lg`: a top-level section heading, the size of a menu row (40px, subhead, semibold).
		 * Put an icon before the text, like in a MenuButton.
		 */
		size?: 'default' | 'lg';
	} = $props();

	const sidebar = useSidebar();
	const group = useSidebarGroup();
	// On the icon rail the label slides up out of view: a negative margin of its height plus the 2px
	// the rows keep under it, so groups on the rail sit 16px apart, as they do when it's open.
	const base = $derived(
		cn(
			'flex shrink-0 items-center px-3 whitespace-nowrap transition-[margin,opacity,color,background-color] duration-300 ease-glass group-data-[collapsible=icon]/sidebar:opacity-0',
			size === 'lg'
				? // Icons and gap as in a MenuButton, so its icon and text line up with the rows'.
					'h-10 gap-2.5 text-subhead font-semibold text-foreground group-data-[collapsible=icon]/sidebar:-mt-10.5 [&_svg]:size-4 [&_svg]:shrink-0 [&_svg]:text-muted-foreground'
				: 'h-8 gap-2 text-caption font-medium text-muted-foreground group-data-[collapsible=icon]/sidebar:-mt-8.5'
		)
	);
</script>

{#if group?.collapsible}
	<!-- In a collapsible Group: a button that folds the group's content. -->
	<button
		bind:this={ref}
		type="button"
		data-slot="sidebar-group-label"
		aria-expanded={group.open}
		aria-controls={group.contentId}
		inert={sidebar.iconRail}
		class={cn(
			base,
			'w-full rounded-inset text-left focus-ring',
			// A large label is already foreground, so it hovers like a menu row instead.
			size === 'lg'
				? 'hover:bg-sidebar-accent hover:text-sidebar-accent-foreground'
				: 'hover:text-foreground',
			className
		)}
		onclick={() => (group.open = !group.open)}
		{...restProps}
	>
		{@render children?.()}
		<ChevronDownIcon
			aria-hidden="true"
			class={cn(
				'ml-auto shrink-0 transition-transform duration-500 ease-glass',
				size !== 'lg' && 'size-3',
				!group.open && '-rotate-90'
			)}
		/>
	</button>
{:else}
	<div bind:this={ref} data-slot="sidebar-group-label" class={cn(base, className)} {...restProps}>
		{@render children?.()}
	</div>
{/if}
