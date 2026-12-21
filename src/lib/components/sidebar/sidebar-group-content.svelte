<script lang="ts">
	import type { HTMLAttributes } from 'svelte/elements';
	import { cn, type WithElementRef } from '#lib/utils.js';
	import { useSidebar, useSidebarGroup } from './context.svelte.js';

	let {
		ref = $bindable(null),
		nested = false,
		class: className,
		children,
		...restProps
	}: WithElementRef<HTMLAttributes<HTMLDivElement>, HTMLDivElement> & {
		/**
		 * Indent the content behind a guide line, to show it belongs to the label above. The line
		 * runs under the center of a large label's icon, and the rows' text lines up with its text.
		 */
		nested?: boolean;
	} = $props();

	const sidebar = useSidebar();
	const group = useSidebarGroup();
	// Folded only in a collapsible group, and never on the icon rail, where the label is hidden.
	const shown = $derived(!group?.collapsible || group.open || sidebar.iconRail);

	// Clip only while folded or moving, so focus rings aren't cut off when it's open.
	let moving = $state(false);
	let first = true;
	$effect.pre(() => {
		void shown;
		if (first) first = false;
		else moving = true;
	});
</script>

<!-- What a collapsible Group folds away: grid rows animate between 0fr and 1fr. -->
<div
	bind:this={ref}
	id={group?.contentId}
	data-slot="sidebar-group-content"
	data-state={shown ? 'open' : 'closed'}
	inert={!shown}
	class={cn(
		'grid grid-cols-1 grid-rows-[1fr] transition-[grid-template-rows] data-[state=closed]:grid-rows-[0fr] data-[state=closed]:duration-300 data-[state=closed]:ease-glass data-[state=open]:duration-500 data-[state=open]:ease-spring',
		className
	)}
	ontransitionend={(e: TransitionEvent) => {
		if (e.target === e.currentTarget) moving = false;
	}}
	ontransitioncancel={(e: TransitionEvent) => {
		if (e.target === e.currentTarget) moving = false;
	}}
	{...restProps}
>
	<!-- gap-4: Groups inside stack like Groups in Sidebar.Content. Under a label, the first child
	     sits 2px down: the menu's row gap, inside the part that clips, so it folds away with the
	     rows and a folded Group is just its label. (A margin on this element itself would stay:
	     a grid row folded to 0fr still counts its item's margin.) -->
	<div
		class={cn(
			'flex min-h-0 flex-col gap-4 [[data-slot=sidebar-group-label]~*>&>:first-child]:mt-0.5',
			// Line at 20px: the center of a 16px icon 12px into the label. Then the same 8px gap as
			// on the right (Sidebar.Content's padding), so a highlighted row sits evenly between.
			nested &&
				'ml-5 border-l border-sidebar-border pl-2 transition-[margin,padding] duration-500 ease-spring group-data-[collapsible=icon]/sidebar:ml-0 group-data-[collapsible=icon]/sidebar:border-l-0 group-data-[collapsible=icon]/sidebar:pl-0',
			(!shown || moving) && 'overflow-hidden'
		)}
	>
		{@render children?.()}
	</div>
</div>
