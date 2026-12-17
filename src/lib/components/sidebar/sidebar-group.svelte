<script lang="ts">
	import type { HTMLAttributes } from 'svelte/elements';
	import { cn, type WithElementRef } from '#lib/utils.js';
	import { setSidebarGroup } from './context.svelte.js';

	const uid = $props.id();
	let {
		ref = $bindable(null),
		collapsible = false,
		open = $bindable(true),
		class: className,
		children,
		...restProps
	}: WithElementRef<HTMLAttributes<HTMLDivElement>, HTMLDivElement> & {
		/** The label becomes a button that folds the group's GroupContent away. */
		collapsible?: boolean;
		/** Whether a collapsible group is unfolded. */
		open?: boolean;
	} = $props();

	setSidebarGroup({
		get collapsible() {
			return collapsible;
		},
		get open() {
			return open;
		},
		set open(value) {
			open = value;
		},
		contentId: `sidebar-group-${uid}`
	});
</script>

<div
	bind:this={ref}
	data-slot="sidebar-group"
	data-state={collapsible ? (open ? 'open' : 'closed') : undefined}
	class={cn('relative flex min-w-0 flex-col gap-1', className)}
	{...restProps}
>
	{@render children?.()}
</div>
