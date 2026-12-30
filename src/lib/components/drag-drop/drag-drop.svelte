<script lang="ts" generics="T = unknown">
	/* eslint-disable @typescript-eslint/no-unnecessary-type-assertion --
	   ESLint reads the generic T as any. The type check needs the assertions. */
	import type { HTMLAttributes } from 'svelte/elements';
	import { cn, type WithElementRef } from '#lib/utils.js';
	import { useStrings } from '#lib/components/strings/context.js';
	import {
		DragDropState,
		setDragDrop,
		type DragDropMove,
		type DragDropTarget
	} from './context.svelte.js';

	const uid = $props.id();
	let {
		ref = $bindable(null),
		onMove,
		canDrop,
		class: className,
		children,
		...restProps
	}: WithElementRef<HTMLAttributes<HTMLDivElement>> & {
		/** Called after a drop that changed something, e.g. to save the new order. */
		onMove?: (move: DragDropMove<T>) => void;
		/** Whether an item may enter another list. Without it, every list takes every item. */
		canDrop?: (target: DragDropTarget<T>) => boolean;
	} = $props();

	const strings = useStrings();

	const group = setDragDrop(
		new DragDropState(`${uid}-hint`, {
			strings,
			canDrop: (target) => canDrop?.(target as DragDropTarget<T>) ?? true,
			onMove: (move) => onMove?.(move as DragDropMove<T>)
		})
	);

	// Runs after the lists have drawn the change.
	$effect(() => {
		void group.drag;
		group.resize();
	});

	$effect(() => {
		const root = ref;
		if (!root) return;
		group.root = root;
		// Keeps the page still under a finger that is dragging. Svelte's own touch listeners are
		// passive, so they can't.
		const hold = (e: TouchEvent) => {
			if (group.drag && !group.drag.keyboard) e.preventDefault();
		};
		root.addEventListener('touchmove', hold, { passive: false });
		return () => {
			root.removeEventListener('touchmove', hold);
			group.destroy();
		};
	});
</script>

<!-- Holds one or more lists; items move within a list and between them. Lay the lists out with
     class. Works with a mouse, touch and the keyboard, and says each move to screen readers. -->
<div
	bind:this={ref}
	data-slot="drag-drop"
	data-dragging={group.drag && !group.drag.keyboard ? '' : undefined}
	class={cn('data-dragging:cursor-grabbing data-dragging:select-none', className)}
	{...restProps}
>
	{@render children?.()}
	<span id={group.hintId} hidden>{strings.dragHint}</span>
	<span role="status" class="sr-only">{group.announcement}</span>
</div>
