<script lang="ts">
	import { RadioGroup as RadioGroupPrimitive } from 'bits-ui';
	import { getField } from '#lib/components/field/context.svelte.js';
	import { cn, type WithoutChildrenOrChild } from '#lib/utils.js';
	import type { Snippet } from 'svelte';

	let {
		ref = $bindable(null),
		value = $bindable(''),
		class: className,
		children,
		...restProps
	}: WithoutChildrenOrChild<RadioGroupPrimitive.RootProps> & { children?: Snippet } = $props();

	// Inside a <Field>: named by its label, linked to its hint and error.
	const field = getField();
</script>

<!-- Pick one of a few visible options. Rows are 16px apart, as between checkboxes: each item's
     tap area reaches 8px above and below it. Under a Field's label it sits 16px down too, so the
     label isn't closer to the first row than the rows are to each other. Arrow keys move between
     items. -->
<RadioGroupPrimitive.Root
	bind:ref
	bind:value
	data-slot="radio-group"
	class={cn('grid gap-4 [[data-slot=field-label]~&]:mt-2', className)}
	aria-labelledby={field?.labelId}
	aria-describedby={field?.describedBy}
	aria-invalid={field?.invalid ? 'true' : undefined}
	{...restProps}
>
	{@render children?.()}
</RadioGroupPrimitive.Root>
