<script lang="ts">
	import { Progress as ProgressPrimitive } from 'bits-ui';
	import { cn, type WithoutChildrenOrChild } from '#lib/utils.js';

	let {
		ref = $bindable(null),
		class: className,
		max = 100,
		value,
		...restProps
	}: WithoutChildrenOrChild<ProgressPrimitive.RootProps> = $props();

	const indeterminate = $derived(value === null);
</script>

<!-- How far along something is. Pass `value={null}` when you can't tell: a short bar keeps moving. -->
<ProgressPrimitive.Root
	bind:ref
	data-slot="progress"
	class={cn(
		'relative flex h-2 w-full items-center overflow-hidden rounded-control bg-fill-strong',
		className
	)}
	{value}
	{max}
	{...restProps}
>
	<div
		data-slot="progress-indicator"
		class={cn(
			'h-full rounded-control bg-primary',
			indeterminate
				? // With reduced motion, a faded full bar instead of a moving one.
					'w-1/3 animate-progress-indeterminate motion-reduce:w-full motion-reduce:animate-none motion-reduce:opacity-40'
				: 'w-full flex-1 transition-transform duration-300 ease-glass'
		)}
		style:transform={indeterminate
			? undefined
			: `translateX(-${100 - (100 * (value ?? 0)) / (max ?? 1)}%)`}
	></div>
</ProgressPrimitive.Root>
