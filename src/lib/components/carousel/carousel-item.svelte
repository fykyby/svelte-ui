<script lang="ts">
	import type { HTMLAttributes } from 'svelte/elements';
	import { cn, type WithElementRef } from '#lib/utils.js';
	import { useCarousel } from './context.svelte.js';

	let {
		ref = $bindable(null),
		class: className,
		children,
		...restProps
	}: WithElementRef<HTMLAttributes<HTMLDivElement>> = $props();

	const carousel = useCarousel();
</script>

<!-- One slide, full width by default. For several in view, set a basis: `basis-1/2 lg:basis-1/3`.
     Its aria-label ("2 of 5") comes from the Root. -->
<div
	bind:this={ref}
	data-slot="carousel-item"
	role="group"
	aria-roledescription="slide"
	class={cn(
		'min-w-0 shrink-0 grow-0 basis-full',
		carousel.orientation === 'horizontal' ? 'pl-6' : 'pt-6',
		className
	)}
	{...restProps}
>
	{@render children?.()}
</div>
