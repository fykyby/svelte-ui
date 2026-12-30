<script lang="ts">
	import type { Component, Snippet } from 'svelte';
	import ChevronRightIcon from '@lucide/svelte/icons/chevron-right';
	import { cn } from '#lib/utils.js';
	import { setTreeLevel, useTree, useTreeLevel } from './context.svelte.js';

	const uid = $props.id();
	let {
		value = uid,
		label,
		icon: Icon,
		open = $bindable(false),
		id,
		class: className,
		children
	}: {
		/** Identifies the item for selection. Defaults to a generated id. */
		value?: string;
		label: string;
		/** An icon component, e.g. a Lucide icon. */
		icon?: Component<{ class?: string }>;
		/** Branches: whether the children are showing. */
		open?: boolean;
		id?: string;
		class?: string;
		/** Nested Tree.Items: makes this a branch. */
		children?: Snippet;
	} = $props();

	const tree = useTree();
	const level = useTreeLevel();
	setTreeLevel(level + 1);

	const branch = $derived(!!children);
	const selected = $derived(tree.selected === value);

	// The first item is the tab stop until something is selected or focused. Items set up in
	// document order, so the first to get here is the top one.
	$effect.pre(() => {
		if (tree.active === undefined) tree.active = value;
	});

	$effect(() => {
		const id = value;
		tree.items.set(id, {
			get branch() {
				return branch;
			},
			get open() {
				return open;
			},
			setOpen: (next) => (open = next)
		});
		return () => tree.items.delete(id);
	});

	// Clip only while closed or moving, so focus rings inside aren't cut off when open.
	let moving = $state(false);
	let first = true;
	$effect.pre(() => {
		void open;
		if (first) first = false;
		else moving = true;
	});
</script>

<li
	{id}
	role="treeitem"
	data-slot="tree-item"
	data-value={value}
	aria-level={level}
	aria-selected={selected}
	aria-expanded={branch ? open : undefined}
	tabindex={tree.active === value ? 0 : -1}
	class={cn('outline-none [&:focus-visible>[data-slot=tree-row]]:focus-ring-shown', className)}
	onfocus={(e) => {
		if (e.target === e.currentTarget) tree.active = value;
	}}
>
	<!-- The row: 8px in, a chevron (or the space for one), the icon, the label. -->
	<!-- svelte-ignore a11y_click_events_have_key_events, a11y_no_static_element_interactions (the treeitem handles keys) -->
	<div
		data-slot="tree-row"
		data-selected={selected || undefined}
		class="flex h-8 cursor-default items-center gap-1.5 rounded-item px-2 text-subhead whitespace-nowrap transition-colors duration-150 ease-glass select-none hover:bg-fill data-selected:bg-accent data-selected:font-medium data-selected:text-accent-foreground [&_svg]:size-4 [&_svg]:shrink-0 [&_svg]:text-muted-foreground"
		onclick={() => {
			tree.select(value);
			if (branch) open = !open;
		}}
	>
		{#if branch}
			<ChevronRightIcon
				aria-hidden="true"
				class={cn('transition-transform duration-300 ease-glass', open && 'rotate-90')}
			/>
		{:else}
			<span aria-hidden="true" class="size-4 shrink-0"></span>
		{/if}
		{#if Icon}<Icon class="size-4" />{/if}
		<span class="truncate">{label}</span>
	</div>
	{#if children}
		<!-- Folds like Sidebar.GroupContent: grid rows between 0fr and 1fr. The guide line sits
		     under the chevron's center (8px + 8px), then 8px to the child rows. -->
		<div
			data-slot="tree-group"
			data-state={open ? 'open' : 'closed'}
			inert={!open}
			class="grid grid-cols-1 grid-rows-[1fr] transition-[grid-template-rows] data-[state=closed]:grid-rows-[0fr] data-[state=closed]:duration-300 data-[state=closed]:ease-glass data-[state=open]:duration-500 data-[state=open]:ease-spring"
			ontransitionend={(e) => {
				if (e.target === e.currentTarget) moving = false;
			}}
			ontransitioncancel={(e) => {
				if (e.target === e.currentTarget) moving = false;
			}}
		>
			<!-- The part that folds has no padding or border of its own, so it folds all the way to 0
			     and no bit of the guide line stays under a closed folder. -->
			<div class={cn('min-h-0', (!open || moving) && 'overflow-hidden')}>
				<ul role="group" class="ml-4 flex flex-col gap-0.5 border-l border-glass-edge pt-0.5 pl-2">
					{@render children()}
				</ul>
			</div>
		</div>
	{/if}
</li>
