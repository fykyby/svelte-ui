<script lang="ts">
	import { cn, type HeadingLevel, type WithElementRef } from '#lib/utils.js';
	import type { HTMLAttributes } from 'svelte/elements';

	type Size = 'display' | 'title-1' | 'title-2' | 'title-3' | 'headline';

	let {
		ref = $bindable(null),
		level = 2,
		size,
		class: className,
		children,
		...restProps
	}: WithElementRef<HTMLAttributes<HTMLHeadingElement>, HTMLHeadingElement> & {
		/** Document outline level: `level={2}` renders an <h2>. */
		level?: HeadingLevel;
		/** Text style from the type scale. Defaults to one that fits the level. */
		size?: Size;
	} = $props();

	// Full class names, so Tailwind finds them.
	const sizes: Record<Size, string> = {
		display: 'text-display',
		'title-1': 'text-title-1',
		'title-2': 'text-title-2',
		'title-3': 'text-title-3',
		headline: 'text-headline'
	};
	const byLevel: Record<HeadingLevel, Size> = {
		1: 'title-1',
		2: 'title-2',
		3: 'title-3',
		4: 'headline',
		5: 'headline',
		6: 'headline'
	};
</script>

<svelte:element
	this={`h${level}`}
	bind:this={ref}
	data-slot="heading"
	class={cn(sizes[size ?? byLevel[level]], 'text-foreground', className)}
	{...restProps}
>
	{@render children?.()}
</svelte:element>
