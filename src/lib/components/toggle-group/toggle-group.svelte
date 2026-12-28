<script lang="ts">
	import { ToggleGroup as ToggleGroupPrimitive } from 'bits-ui';
	import { getField } from '#lib/components/field/context.svelte.js';
	import { pillClass, SlidingPill } from '#lib/internal/sliding-pill.svelte.js';
	import { cn, type WithoutChild } from '#lib/utils.js';

	let {
		ref = $bindable(null),
		value = $bindable(),
		onValueChange,
		required = false,
		class: className,
		children,
		...restProps
	}: WithoutChild<ToggleGroupPrimitive.RootProps> & {
		/** Always keep one chosen: clicking the only chosen item doesn't clear it. */
		required?: boolean;
	} = $props();

	// Inside a <Field>: named by its label, linked to its hint and error.
	const field = getField();

	// One choice: Tabs' pill slides to it. With several, each chosen item draws its own.
	const single = $derived(restProps.type === 'single');
	const pill = new SlidingPill(
		() => (single ? ref : null),
		'[data-slot="toggle-group"]',
		'[data-slot="toggle-group-item"]',
		'[data-state="on"]'
	);

	function change(next: string | string[]) {
		if (required && !next.length) return;
		value = next;
		(onValueChange as ((value: string | string[]) => void) | undefined)?.(next);
	}
</script>

<!-- Options side by side, like Tabs' track, for a setting instead of panels: a view, an alignment, a
     filter. type="single" picks one, type="multiple" any number. -->
<ToggleGroupPrimitive.Root
	bind:ref
	bind:value={() => (value ?? (single ? '' : [])) as never, (next: never) => change(next)}
	data-slot="toggle-group"
	data-sliding={single && pill.rect ? '' : undefined}
	aria-labelledby={field?.labelId}
	aria-describedby={field?.describedBy}
	class={cn(
		'relative isolate inline-flex h-10 w-fit max-w-full items-center gap-0.5 rounded-control glass-thin p-1 data-[orientation=vertical]:h-fit data-[orientation=vertical]:flex-col data-[orientation=vertical]:items-stretch data-[orientation=vertical]:rounded-field',
		pill.overflowing && 'overflow-x-auto',
		className
	)}
	{...restProps}
>
	{#if single && pill.rect}
		<span
			aria-hidden="true"
			class={cn(
				'pointer-events-none absolute top-0 left-0 -z-10 rounded-control',
				pillClass,
				pill.motionClass
			)}
			style={pill.style}
		></span>
	{/if}
	{@render children?.()}
</ToggleGroupPrimitive.Root>
