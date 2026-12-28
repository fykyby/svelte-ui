<script lang="ts">
	import { cn, type HeadingLevel, type WithElementRef } from '#lib/utils.js';
	import type { HTMLAttributes } from 'svelte/elements';

	let {
		ref = $bindable(null),
		level = 3,
		class: className,
		children,
		...restProps
	}: WithElementRef<HTMLAttributes<HTMLElement>> & {
		/** Heading level. Defaults to 3. Styling is the same at every level. */
		level?: HeadingLevel;
	} = $props();
</script>

<svelte:element
	this={`h${level}`}
	bind:this={ref}
	data-slot="empty-state-title"
	class={cn('text-title-3', className)}
	{...restProps}
>
	{@render children?.()}
</svelte:element>
