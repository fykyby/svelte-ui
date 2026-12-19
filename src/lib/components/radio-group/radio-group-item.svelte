<script lang="ts">
	import { RadioGroup as RadioGroupPrimitive } from 'bits-ui';
	import { cn, type WithoutChildrenOrChild } from '#lib/utils.js';

	let {
		ref = $bindable(null),
		class: className,
		...restProps
	}: WithoutChildrenOrChild<RadioGroupPrimitive.ItemProps> = $props();
</script>

<!-- Sized and styled like a Checkbox, but round. Checked, it fills with the primary color and a
     white dot grows in. Give it an id and pair it with a Label. -->
<RadioGroupPrimitive.Item
	bind:ref
	data-slot="radio-group-item"
	class={cn(
		'peer relative flex size-5 shrink-0 items-center justify-center rounded-control glass-thin focus-ring transition-[color,background-color,box-shadow,transform,scale,translate,opacity] duration-200 ease-glass after:absolute after:-inset-x-3 after:-inset-y-2 active:scale-90 disabled:opacity-40 data-[state=checked]:bg-primary data-[state=checked]:shadow-[inset_0_1px_0_0_var(--fill-highlight),var(--elevation-xs)]',
		// Invalid while its group is (a Field with an error).
		'in-aria-invalid:outline-3 in-aria-invalid:outline-offset-1 in-aria-invalid:outline-destructive/35',
		className
	)}
	{...restProps}
>
	{#snippet children({ checked })}
		{#if checked}
			<span
				data-slot="radio-group-indicator"
				class="size-2 animate-in rounded-control bg-primary-foreground duration-300 ease-spring fade-in-0 zoom-in-50"
			></span>
		{/if}
	{/snippet}
</RadioGroupPrimitive.Item>
