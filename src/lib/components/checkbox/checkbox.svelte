<script lang="ts">
	import { Checkbox as CheckboxPrimitive } from 'bits-ui';
	import MinusIcon from '@lucide/svelte/icons/minus';
	import CheckIcon from '@lucide/svelte/icons/check';
	import { getField } from '#lib/components/field/context.svelte.js';
	import { cn, type WithoutChildrenOrChild } from '#lib/utils.js';

	let {
		ref = $bindable(null),
		checked = $bindable(false),
		indeterminate = $bindable(false),
		class: className,
		...restProps
	}: WithoutChildrenOrChild<CheckboxPrimitive.RootProps> = $props();

	// Inside a <Field>: take its id, hint/error links and invalid state.
	const field = getField();
</script>

<CheckboxPrimitive.Root
	bind:ref
	data-slot="checkbox"
	class={cn(
		'peer relative flex size-5 shrink-0 items-center justify-center rounded-check glass-thin focus-ring invalid-ring transition-[color,background-color,box-shadow,transform,scale,translate,opacity] duration-200 ease-glass after:absolute after:-inset-x-3 after:-inset-y-2 active:scale-90 disabled:opacity-40 data-[state=indeterminate]:bg-primary data-[state=indeterminate]:text-primary-foreground data-[state=indeterminate]:shadow-[inset_0_1px_0_0_var(--fill-highlight),var(--elevation-xs)] data-checked:bg-primary data-checked:text-primary-foreground data-checked:shadow-[inset_0_1px_0_0_var(--fill-highlight),var(--elevation-xs)]',
		className
	)}
	bind:checked
	bind:indeterminate
	{...field?.controlProps}
	{...restProps}
>
	{#snippet children({ checked, indeterminate })}
		<div
			data-slot="checkbox-indicator"
			class="grid place-content-center text-current [&>svg]:size-3.5 [&>svg]:animate-in [&>svg]:stroke-3 [&>svg]:duration-300 [&>svg]:ease-spring [&>svg]:fade-in-0 [&>svg]:zoom-in-50"
		>
			{#if indeterminate}
				<MinusIcon />
			{:else if checked}
				<CheckIcon />
			{/if}
		</div>
	{/snippet}
</CheckboxPrimitive.Root>
