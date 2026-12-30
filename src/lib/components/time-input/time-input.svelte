<script lang="ts" generics="T extends TimeValue = Time">
	import type { Time } from '@internationalized/date';
	import { TimeField as TimeFieldPrimitive, type TimeValue } from 'bits-ui';
	import * as v from '#lib/components/date-input/variants.js';
	import { getField } from '#lib/components/field/context.svelte.js';
	import { cn } from '#lib/utils.js';

	let {
		value = $bindable(),
		placeholder = $bindable(),
		name,
		'aria-label': ariaLabel,
		id,
		class: className,
		...restProps
	}: Omit<TimeFieldPrimitive.RootProps<T>, 'children'> & {
		/** Form field name: the time submits with the form as HH:MM:SS. */
		name?: string;
		/** Accessible name, outside a Field. */
		'aria-label'?: string;
		/** Id for the field. Inside a Field, it replaces the generated one. */
		id?: string;
		/** Classes for the field. */
		class?: string;
	} = $props();

	// Inside a <Field>: take its id, hint/error links and invalid state.
	const field = getField();
</script>

<!-- A time you type part by part; the arrow keys step each part. Date input's field, without the
     calendar. The value is a Time from @internationalized/date, e.g. `new Time(9, 30)`. -->
<TimeFieldPrimitive.Root bind:value bind:placeholder {...restProps}>
	<TimeFieldPrimitive.Input
		data-slot="time-input"
		class={cn(v.field, 'pr-4', className)}
		{name}
		{...field?.controlProps}
		id={id ?? field?.id}
		aria-label={ariaLabel}
		aria-labelledby={ariaLabel ? undefined : field?.labelId}
	>
		{#snippet children({ segments })}
			{#each segments as { part, value: text }, i (i)}
				<TimeFieldPrimitive.Segment {part} class={v.segment}>{text}</TimeFieldPrimitive.Segment>
			{/each}
		{/snippet}
	</TimeFieldPrimitive.Input>
</TimeFieldPrimitive.Root>
