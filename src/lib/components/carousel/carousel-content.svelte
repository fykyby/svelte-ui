<script lang="ts">
	import type { HTMLAttributes } from 'svelte/elements';
	import emblaCarouselSvelte from 'embla-carousel-svelte';
	import type { EmblaCarouselType } from 'embla-carousel';
	import { cn, type WithElementRef } from '#lib/utils.js';
	import { useCarousel } from './context.svelte.js';

	let {
		ref = $bindable(null),
		class: className,
		children,
		...restProps
	}: WithElementRef<HTMLAttributes<HTMLDivElement>> = $props();

	const carousel = useCarousel();
	const horizontal = $derived(carousel.orientation === 'horizontal');
</script>

<!-- The viewport clips a little outside the slides, so a card's edge (a ring outside its box) and
     shadow show whole at rest; the slides themselves stay where the layout puts them (negative
     margin, matching padding). Its corners are the card radius plus that 16px, parallel to the
     cards' corners, so a card slides out behind a rounded edge. Rounded clipping needs both axes
     clipped, so it reaches across too: 8px above and 32px below for the shadow, which falls down.
     16px to the sides, less than the 24px between slides, so the next card's edge stays hidden.
     Slides are 24px apart, like cards in a grid: each Item's padding, with the row pulled back. -->
<div
	data-slot="carousel-content"
	class={cn(
		'-mx-4 overflow-clip rounded-[calc(var(--radius-card)+--spacing(4))] px-4',
		horizontal ? '-mt-2 -mb-8 pt-2 pb-8' : '-my-4 py-4'
	)}
	use:emblaCarouselSvelte={{
		options: { ...carousel.options, axis: horizontal ? 'x' : 'y' },
		plugins: carousel.plugins
	}}
	onemblaInit={(e: CustomEvent<EmblaCarouselType>) => (carousel.api = e.detail)}
>
	<div
		bind:this={ref}
		class={cn('flex', horizontal ? '-ml-6' : '-mt-6 h-full flex-col', className)}
		{...restProps}
	>
		{@render children?.()}
	</div>
</div>
