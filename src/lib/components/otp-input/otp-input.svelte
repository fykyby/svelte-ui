<script lang="ts">
	import { PinInput as PinInputPrimitive, REGEXP_ONLY_DIGITS } from 'bits-ui';
	import { getField } from '#lib/components/field/context.svelte.js';
	import { cn } from '#lib/utils.js';

	let {
		ref = $bindable(null),
		value = $bindable(''),
		maxlength = 6,
		groups,
		pattern = REGEXP_ONLY_DIGITS,
		class: className,
		...restProps
	}: Omit<PinInputPrimitive.RootProps, 'children' | 'child'> & {
		/** Split the cells into groups with a dash between, e.g. [3, 3]. One group by default. */
		groups?: number[];
	} = $props();

	// Inside a <Field>: the hidden input takes its id, hint/error links and invalid state.
	const field = getField();

	// Cell index ranges for each group.
	const ranges = $derived.by(() => {
		const sizes = groups?.length ? groups : [maxlength];
		let start = 0;
		return sizes.map((size) => {
			const range = [start, start + size] as const;
			start += size;
			return range;
		});
	});
</script>

<!-- A code split into boxes, one character each. A hidden input holds the value, so typing,
     pasting, deleting and one-time-code autofill work like any input. Digits only by default. -->
<PinInputPrimitive.Root
	bind:ref
	bind:value
	{maxlength}
	{pattern}
	data-slot="otp-input"
	class={cn('flex items-center gap-2 has-disabled:opacity-40', className)}
	inputId={field?.id}
	aria-describedby={field?.describedBy}
	aria-invalid={field?.invalid ? 'true' : undefined}
	{...restProps}
>
	{#snippet children({ cells })}
		{#each ranges as [start, end], i (start)}
			{#if i > 0}
				<span aria-hidden="true" class="h-px w-2.5 rounded-control bg-muted-foreground/50"></span>
			{/if}
			<div class="flex items-center gap-2">
				{#each cells.slice(start, end) as cell, j (start + j)}
					<!-- 48px tall: the characters use the larger title-3 size. -->
					<PinInputPrimitive.Cell
						{cell}
						aria-invalid={field?.invalid ? 'true' : undefined}
						class={cn(
							'relative flex h-12 w-10 items-center justify-center rounded-item glass-thin text-title-3 tabular-nums invalid-ring transition-[outline-color,background-color] duration-200 ease-glass',
							cell.isActive && 'focus-ring-shown'
						)}
					>
						{cell.char}
						{#if cell.hasFakeCaret}
							<span class="pointer-events-none absolute inset-0 flex items-center justify-center">
								<span class="h-5 w-px animate-caret-blink bg-foreground"></span>
							</span>
						{/if}
					</PinInputPrimitive.Cell>
				{/each}
			</div>
		{/each}
	{/snippet}
</PinInputPrimitive.Root>
