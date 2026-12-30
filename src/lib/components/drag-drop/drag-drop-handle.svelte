<script lang="ts">
	import { untrack } from 'svelte';
	import type { HTMLButtonAttributes } from 'svelte/elements';
	import GripVerticalIcon from '@lucide/svelte/icons/grip-vertical';
	import { Button } from '#lib/components/button/index.js';
	import type { ButtonSize, ButtonVariant } from '#lib/components/button/variants.js';
	import { useStrings } from '#lib/components/strings/context.js';
	import { cn, type WithElementRef } from '#lib/utils.js';
	import { useDragItem } from './context.svelte.js';

	let {
		ref = $bindable(null),
		variant = 'ghost',
		size = 'icon-sm',
		class: className,
		onkeydown,
		children,
		...restProps
	}: WithElementRef<HTMLButtonAttributes, HTMLButtonElement> & {
		variant?: ButtonVariant;
		/** Button's sizes. */
		size?: ButtonSize;
	} = $props();

	const strings = useStrings();
	const item = useDragItem();

	// Untracked: adding a handle changes the list's count, which must not run this again.
	$effect(() => untrack(() => item.addHandle()));
</script>

<!-- The part of an item to drag it by, so the rest can hold links, buttons and text to select.
     touch-none: a finger on it drags right away instead of scrolling. -->
<Button
	bind:ref
	{variant}
	{size}
	disabled={item.disabled}
	aria-label={strings.dragItem(item.label)}
	aria-describedby={item.hintId}
	class={cn(
		'cursor-grab touch-none text-muted-foreground active:scale-100 active:cursor-grabbing',
		className
	)}
	onkeydown={(e: KeyboardEvent) => {
		onkeydown?.(e as Parameters<NonNullable<typeof onkeydown>>[0]);
		if (!e.defaultPrevented) item.onKeydown(e);
	}}
	{...restProps as object}
	data-slot="drag-drop-handle"
>
	{#if children}{@render children()}{:else}<GripVerticalIcon />{/if}
</Button>
