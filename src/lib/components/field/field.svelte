<script lang="ts">
	import { untrack } from 'svelte';
	import type { HTMLAttributes } from 'svelte/elements';
	import { cn, type WithElementRef } from '#lib/utils.js';
	import { FieldState, setField } from './context.svelte.js';

	type Props = WithElementRef<HTMLAttributes<HTMLDivElement>> & {
		/** Id for the control. Generated when omitted. */
		id?: string;
		/** Mark the control invalid. A Field.Error with a message does this automatically. */
		invalid?: boolean;
	};

	const uid = $props.id();
	let {
		ref = $bindable(null),
		id,
		invalid = false,
		class: className,
		children,
		...restProps
	}: Props = $props();

	// The id is fixed for the field's lifetime, so the control keeps the same id.
	const field = setField(
		new FieldState(
			untrack(() => id ?? `field-${uid}`),
			() => invalid
		)
	);
</script>

<div
	bind:this={ref}
	data-slot="field"
	data-invalid={field.invalid ? '' : undefined}
	class={cn('grid gap-2', className)}
	{...restProps}
>
	{@render children?.()}
</div>
