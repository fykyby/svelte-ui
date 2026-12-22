<script lang="ts">
	import { Slider as SliderPrimitive } from 'bits-ui';
	import { getField } from '#lib/components/field/context.svelte.js';
	import { cn, type WithoutChildrenOrChild } from '#lib/utils.js';

	let {
		ref = $bindable(null),
		value = $bindable(),
		orientation = 'horizontal',
		class: className,
		...restProps
	}: WithoutChildrenOrChild<SliderPrimitive.RootProps> = $props();

	// Inside a <Field>: each thumb is named by its label and linked to its hint and error.
	const field = getField();
</script>

<!-- The track is Progress's: 8px of fill-strong, the range in the primary color. The thumb is the
     Switch's: white, 24px, with its edge and small shadow. Pass `type="multiple"` and two values
     for a range. -->
<SliderPrimitive.Root
	bind:ref
	bind:value={value as never}
	data-slot="slider"
	{orientation}
	class={cn(
		'relative flex w-full touch-none items-center select-none not-data-disabled:cursor-pointer data-[orientation=vertical]:h-full data-[orientation=vertical]:min-h-40 data-[orientation=vertical]:w-auto data-[orientation=vertical]:flex-col data-disabled:opacity-40',
		className
	)}
	{...restProps}
>
	{#snippet children({ thumbItems })}
		<span
			data-slot="slider-track"
			data-orientation={orientation}
			class="relative grow overflow-hidden rounded-control bg-fill-strong data-[orientation=horizontal]:h-2 data-[orientation=horizontal]:w-full data-[orientation=vertical]:h-full data-[orientation=vertical]:w-2"
		>
			<SliderPrimitive.Range
				data-slot="slider-range"
				class="absolute rounded-control bg-primary data-[orientation=horizontal]:h-full data-[orientation=vertical]:w-full"
			/>
		</span>
		{#each thumbItems as { index } (index)}
			<SliderPrimitive.Thumb
				data-slot="slider-thumb"
				{index}
				aria-labelledby={field?.labelId}
				aria-describedby={field?.describedBy}
				aria-invalid={field?.invalid ? 'true' : undefined}
				class="block size-6 shrink-0 rounded-control bg-white shadow-[0_0_0_1px_var(--glass-edge),var(--elevation-sm)] focus-ring invalid-ring transition-[scale] duration-200 ease-glass after:absolute after:-inset-2 active:scale-110 data-disabled:pointer-events-none"
			/>
		{/each}
	{/snippet}
</SliderPrimitive.Root>
