<script lang="ts">
	import { cn, type WithElementRef, type WithoutChildren } from '#lib/utils.js';
	import { getField } from '#lib/components/field/context.svelte.js';
	import type { HTMLTextareaAttributes } from 'svelte/elements';

	let {
		ref = $bindable(null),
		value = $bindable(),
		class: className,
		'data-slot': dataSlot = 'textarea',
		...restProps
	}: WithoutChildren<WithElementRef<HTMLTextareaAttributes>> = $props();

	// Inside a <Field>: take its id, hint/error links and invalid state.
	const field = getField();
</script>

<textarea
	bind:this={ref}
	data-slot={dataSlot}
	class={cn(
		'flex field-sizing-content min-h-24 w-full rounded-field glass-thin px-4 py-3 text-subhead focus-ring invalid-ring transition-[color,background-color,box-shadow,transform,scale,translate,opacity] duration-200 ease-glass placeholder:text-muted-foreground disabled:opacity-40 pointer-coarse:text-body',
		className
	)}
	bind:value
	{...field?.controlProps}
	{...restProps}></textarea>
