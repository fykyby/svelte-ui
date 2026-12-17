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
		/** Render as a heading of this level. Omitted, the title is a plain div, which suits most alerts. */
		level?: HeadingLevel;
	} = $props();
</script>

<svelte:element
	this={level ? `h${level}` : 'div'}
	bind:this={ref}
	data-slot="alert-title"
	class={cn(
		'font-semibold group-has-[>svg]/alert:col-start-2 [&_a]:underline [&_a]:underline-offset-3 [&_a]:hover:text-foreground',
		className
	)}
	{...restProps}
>
	{@render children?.()}
</svelte:element>
