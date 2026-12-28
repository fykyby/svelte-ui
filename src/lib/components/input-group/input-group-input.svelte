<script lang="ts">
	import { getField } from '#lib/components/field/context.svelte.js';
	import { cn, type WithElementRef } from '#lib/utils.js';
	import type { HTMLInputAttributes } from 'svelte/elements';

	let {
		ref = $bindable(null),
		value = $bindable(),
		type,
		class: className,
		...restProps
	}: WithElementRef<Omit<HTMLInputAttributes, 'value'>, HTMLInputElement> & {
		value?: string | number | null;
	} = $props();

	// Inside a <Field>: take its id, hint/error links and invalid state.
	const field = getField();
</script>

<!-- Takes Input's props. The group draws the pill and its states. -->
<input
	bind:this={ref}
	data-slot="input-group-input"
	class={cn(
		'h-full min-w-0 flex-1 bg-transparent outline-none placeholder:text-muted-foreground first:pl-4 last:pr-4',
		className
	)}
	{type}
	bind:value
	{...field?.controlProps}
	{...restProps}
/>
