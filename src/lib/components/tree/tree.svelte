<script lang="ts">
	import type { HTMLAttributes } from 'svelte/elements';
	import { cn, type WithElementRef } from '#lib/utils.js';
	import { TreeState, setTree } from './context.svelte.js';

	let {
		ref = $bindable(null),
		selected = $bindable(),
		class: className,
		children,
		...restProps
	}: WithElementRef<HTMLAttributes<HTMLUListElement>, HTMLUListElement> & {
		/** The selected item's value. */
		selected?: string;
	} = $props();

	const tree = setTree(
		new TreeState(
			() => selected,
			(value) => (selected = value)
		)
	);

	/** Items you can reach: not inside a closed branch. */
	function visibleItems() {
		if (!ref) return [];
		return [...ref.querySelectorAll<HTMLElement>('[role=treeitem]')].filter(
			(el) => !el.parentElement?.closest('[data-slot=tree-group][data-state=closed]')
		);
	}

	function focus(el: HTMLElement | null | undefined) {
		if (!el?.dataset.value) return;
		tree.active = el.dataset.value;
		el.focus();
	}

	// The WAI-ARIA tree pattern: Up/Down move, Right opens or goes in, Left closes or goes up,
	// Home/End jump, Enter/Space select (and open or close a branch).
	function onkeydown(e: KeyboardEvent) {
		const current = (e.target as HTMLElement).closest<HTMLElement>('[role=treeitem]');
		if (!current?.dataset.value) return;
		const item = tree.items.get(current.dataset.value);
		const items = visibleItems();
		const index = items.indexOf(current);
		switch (e.key) {
			case 'ArrowDown':
				focus(items[index + 1]);
				break;
			case 'ArrowUp':
				focus(items[index - 1]);
				break;
			case 'Home':
				focus(items[0]);
				break;
			case 'End':
				focus(items.at(-1));
				break;
			case 'ArrowRight':
				if (!item?.branch) return;
				if (!item.open) item.setOpen(true);
				else focus(current.querySelector<HTMLElement>('[role=group] [role=treeitem]'));
				break;
			case 'ArrowLeft':
				if (item?.branch && item.open) item.setOpen(false);
				else focus(current.parentElement?.closest<HTMLElement>('[role=treeitem]'));
				break;
			case 'Enter':
			case ' ':
				tree.select(current.dataset.value);
				if (item?.branch) item.setOpen(!item.open);
				break;
			default:
				return;
		}
		e.preventDefault();
	}
</script>

<!-- A hierarchy you can open, like files and folders. Name it with aria-label. Rows are 32px pills
     2px apart; each level is indented behind a guide line, like Sidebar's nested groups. -->
<ul
	bind:this={ref}
	role="tree"
	data-slot="tree"
	class={cn('flex flex-col gap-0.5', className)}
	{onkeydown}
	{...restProps}
>
	{@render children?.()}
</ul>
