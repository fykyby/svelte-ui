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
		/** Heading level. Defaults to 3, for a card inside a section with an h2. Styling is the same at every level. */
		level?: HeadingLevel;
	} = $props();
</script>

<svelte:element
	this={level ? `h${level}` : 'div'}
	bind:this={ref}
	data-slot="card-title"
	class={cn('text-title-3 group-data-[size=sm]/card:text-headline', className)}
	{...restProps}
>
	{@render children?.()}
</svelte:element>
