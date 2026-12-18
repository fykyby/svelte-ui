<script lang="ts">
	import { cn, type HeadingLevel, type WithElementRef } from '#lib/utils.js';
	import type { HTMLAttributes } from 'svelte/elements';

	let {
		ref = $bindable(null),
		level,
		class: className,
		children,
		...restProps
	}: WithElementRef<HTMLAttributes<HTMLElement>> & {
		/** Heading level. Without one it's a plain div: a popover sits outside the page's outline. */
		level?: HeadingLevel;
	} = $props();
</script>

<!-- The small card title: a popover is a compact surface. -->
<svelte:element
	this={level ? `h${level}` : 'div'}
	bind:this={ref}
	data-slot="popover-title"
	class={cn('text-headline', className)}
	{...restProps}
>
	{@render children?.()}
</svelte:element>
