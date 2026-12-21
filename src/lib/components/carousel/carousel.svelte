<script lang="ts">
	import type { HTMLAttributes } from 'svelte/elements';
	import type { EmblaCarouselType, EmblaOptionsType, EmblaPluginType } from 'embla-carousel';
	import { cn, type WithElementRef } from '#lib/utils.js';
	import { CarouselState, setCarousel, type CarouselOrientation } from './context.svelte.js';

	let {
		ref = $bindable(null),
		api = $bindable(),
		opts = {},
		plugins = [],
		orientation = 'horizontal',
		class: className,
		children,
		...restProps
	}: WithElementRef<HTMLAttributes<HTMLDivElement>> & {
		/** The Embla instance, once it's ready: for your own controls or events. */
		api?: EmblaCarouselType;
		/** Embla options, e.g. `{ loop: true }` or `{ align: 'center' }`. */
		opts?: EmblaOptionsType;
		/** Embla plugins, e.g. Autoplay. */
		plugins?: EmblaPluginType[];
		/** Slides move sideways, or up and down. */
		orientation?: CarouselOrientation;
	} = $props();

	const carousel = setCarousel(new CarouselState(() => ({ orientation, options: opts, plugins })));

	// Content hands over the Embla instance once it's set up.
	$effect(() => {
		const instance = carousel.api;
		if (!instance) return;
		api = instance;
		carousel.sync(instance);
		instance.on('select', carousel.sync).on('reInit', carousel.sync);
		return () => {
			instance.off('select', carousel.sync).off('reInit', carousel.sync);
		};
	});

	// Things in a slide that use the arrow keys themselves: they keep them.
	const usesArrows =
		'input, textarea, select, [contenteditable]:not([contenteditable=false]), [role=slider], [role=spinbutton], [role=combobox], [role=listbox], [role=radiogroup], [role=tablist], [role=menu], [role=menubar], [role=tree], [role=grid]';

	// Arrow keys move between slides while focus is inside, along the carousel's axis.
	function onkeydown(e: KeyboardEvent) {
		if (e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return;
		const widget = (e.target as Element).closest(usesArrows);
		if (widget && ref?.contains(widget)) return;
		const [back, forward] =
			orientation === 'horizontal' ? ['ArrowLeft', 'ArrowRight'] : ['ArrowUp', 'ArrowDown'];
		if (e.key === back) {
			e.preventDefault();
			carousel.scrollPrev();
		} else if (e.key === forward) {
			e.preventDefault();
			carousel.scrollNext();
		}
	}
</script>

<!-- A row of slides that moves by swipe, drag, keys or buttons. Built on Embla: it moves the
     slides itself, so there's no scrollbar. Name it with aria-label. -->
<div
	bind:this={ref}
	data-slot="carousel"
	data-orientation={orientation}
	role="region"
	aria-roledescription="carousel"
	class={cn('relative', className)}
	onkeydowncapture={onkeydown}
	{...restProps}
>
	{@render children?.()}
</div>
