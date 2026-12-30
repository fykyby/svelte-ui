<script lang="ts" generics="T">
	/* eslint-disable @typescript-eslint/no-unnecessary-type-assertion --
	   ESLint reads the generic T as any. The type check needs the assertions. */
	import type { Snippet } from 'svelte';
	import { flip } from 'svelte/animate';
	import { prefersReducedMotion } from 'svelte/motion';
	import type { HTMLAttributes } from 'svelte/elements';
	import { cn, type WithElementRef } from '#lib/utils.js';
	import { useStrings } from '#lib/components/strings/context.js';
	import { GLIDE, useDragDrop, type DragListApi } from './context.svelte.js';
	import Item from './drag-drop-item.svelte';

	let {
		ref = $bindable(null),
		items = $bindable([]),
		item,
		name = '',
		getKey,
		getLabel,
		orientation = 'vertical',
		card = false,
		disabled = false,
		empty,
		itemClass,
		class: className,
		'aria-label': ariaLabel,
		...restProps
	}: WithElementRef<Omit<HTMLAttributes<HTMLUListElement>, 'children'>, HTMLUListElement> & {
		/** The items, in order. A drop replaces the array. */
		items?: T[];
		/** How an item looks. Gets the item and its position. */
		item: Snippet<[T, number]>;
		/** Identifies the list in `onMove` and `canDrop`. */
		name?: string;
		/**
		 * What identifies an item, e.g. its id. Must be unique across the lists. Defaults to the item
		 * itself: set it when the items are replaced with new objects, like after a reload.
		 */
		getKey?: (item: T) => string | number;
		/** An item's name, for screen readers. Defaults to its position. */
		getLabel?: (item: T) => string;
		/** How the items are laid out. For `grid`, set the columns with `class`. */
		orientation?: 'vertical' | 'horizontal' | 'grid';
		/** Put each item on a glass card. */
		card?: boolean;
		/** Items can't leave, enter or move. */
		disabled?: boolean;
		/** Shown while the list has no items. */
		empty?: Snippet;
		/**
		 * Classes for each item. Style its place while it's dragged with `data-dragging:`, and the
		 * copy under the pointer with `data-lifted:`.
		 */
		itemClass?: string;
	} = $props();

	const strings = useStrings();
	const group = useDragDrop();

	const list: DragListApi = {
		get name() {
			return name;
		},
		get label() {
			return ariaLabel ?? undefined;
		},
		get element() {
			return ref;
		},
		get orientation() {
			return orientation;
		},
		get disabled() {
			return disabled;
		},
		get items() {
			return items;
		},
		set items(next) {
			items = next as T[];
		},
		key,
		describe: (entry) =>
			getLabel?.(entry as T) ??
			strings.itemNumber(items.findIndex((other) => key(other) === key(entry)) + 1)
	};
	$effect(() => group.register(list));

	function key(entry: unknown) {
		return getKey ? getKey(entry as T) : entry;
	}

	const shown = $derived(group.shown(list) as T[]);

	// With a handle in the items, only it drags them. Without one, all of an item does.
	// Handles report once they are in the page, so until an item is there too, it isn't known which:
	// items then get no tab stop or styles that a handle would take away again.
	let handles = $state(0);
	let mounted = $state(0);
	const whole = $derived(mounted > 0 && !handles && !disabled);

	const INTERACTIVE = 'a, button, input, select, textarea, label, summary, [contenteditable]';

	function onpointerdown(e: PointerEvent & { currentTarget: HTMLElement }, entry: T) {
		const el = e.currentTarget;
		const target = e.target as Element;
		if (disabled || e.button !== 0 || !e.isPrimary) return;
		// An item of a list inside this one.
		if (target.closest('[data-slot=drag-drop-item]') !== el) return;
		const handle = target.closest('[data-slot=drag-drop-handle]');
		if (handles && !handle) return;
		const control = target.closest(INTERACTIVE);
		if (!handle && control && el.contains(control)) return;
		group.press(e, list, entry, el, !!handle);
	}

	/** Items glide to their new place, the dragged one too. One that was hidden has no old place. */
	function glide(node: HTMLElement, rects: { from: DOMRect; to: DOMRect }) {
		if (prefersReducedMotion.current || !rects.from.width || !rects.to.width) {
			return { duration: 0 };
		}
		const from = group.rectBefore(node) ?? rects.from;
		return flip(node, { from, to: rects.to }, { duration: GLIDE });
	}

	const itemApi = (entry: T) => ({
		get label() {
			return list.describe(entry);
		},
		get disabled() {
			return disabled;
		},
		get hintId() {
			return group.hintId;
		},
		onKeydown: (e: KeyboardEvent) => group.onKeydown(e, list, entry),
		addItem: () => {
			mounted++;
			return () => {
				mounted--;
			};
		},
		addHandle: () => {
			handles++;
			return () => {
				handles--;
			};
		}
	});
</script>

<!-- Items 12px apart that move by dragging. An empty list keeps some height, so items can be dropped
     in it. relative: positions are measured from the list. -->
<ul
	bind:this={ref}
	data-slot="drag-drop-list"
	data-orientation={orientation}
	aria-label={ariaLabel}
	class={cn(
		// No scroll anchoring: the browser would scroll along with an item that moves.
		'relative gap-3 [overflow-anchor:none]',
		orientation === 'grid' ? 'grid' : 'flex',
		orientation === 'vertical' && 'flex-col',
		!shown.length && 'min-h-16',
		className
	)}
	{...restProps}
>
	{#each shown as entry, i (key(entry))}
		<!-- svelte-ignore a11y_no_noninteractive_tabindex, a11y_no_noninteractive_element_interactions (Space and Enter pick the item up) -->
		<li
			data-slot="drag-drop-item"
			data-dragging={group.stateOf(list, entry) === 'placeholder' ? '' : undefined}
			data-lifted={group.stateOf(list, entry) === 'lifted' ? '' : undefined}
			tabindex={whole ? 0 : undefined}
			aria-label={whole ? getLabel?.(entry) : undefined}
			aria-roledescription={whole ? strings.draggable : undefined}
			aria-describedby={whole ? group.hintId : undefined}
			class={cn(
				// list-none: the copy under the pointer is outside the list, where it would get a bullet.
				'list-none data-dragging:opacity-40',
				whole &&
					'cursor-grab focus-ring select-none [-webkit-touch-callout:none] active:cursor-grabbing',
				card &&
					'flex items-center gap-3 rounded-card glass px-4 py-3 text-subhead data-lifted:glass-thick',
				itemClass,
				group.stateOf(list, entry) === 'away' && 'hidden'
			)}
			onpointerdown={(e) => onpointerdown(e, entry)}
			onkeydown={(e) => {
				if (whole && e.target === e.currentTarget) group.onKeydown(e, list, entry);
			}}
			ondragstart={(e) => {
				// The browser's own dragging of images.
				if (group.pressed) e.preventDefault();
			}}
			animate:glide
		>
			<Item api={itemApi(entry)}>{@render item(entry, i)}</Item>
		</li>
	{/each}
	{#if empty && !shown.length}
		<li data-slot="drag-drop-empty" class="col-span-full">{@render empty()}</li>
	{/if}
</ul>
