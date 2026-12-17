<script lang="ts">
	import { untrack } from 'svelte';
	import type { HTMLAttributes } from 'svelte/elements';
	import { cn, type WithElementRef } from '#lib/utils.js';
	import { getField } from './context.svelte.js';

	let {
		ref = $bindable(null),
		class: className,
		children,
		...restProps
	}: WithElementRef<HTMLAttributes<HTMLParagraphElement>> = $props();

	const field = getField();
	$effect(() => {
		if (!field) return;
		untrack(() => field.descriptions++);
		return () => untrack(() => field.descriptions--);
	});
</script>

<p
	bind:this={ref}
	id={field?.descriptionId}
	data-slot="field-description"
	class={cn('text-subhead text-muted-foreground', className)}
	{...restProps}
>
	{@render children?.()}
</p>
