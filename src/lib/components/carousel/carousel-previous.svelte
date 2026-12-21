<script lang="ts">
	import ChevronLeftIcon from '@lucide/svelte/icons/chevron-left';
	import ChevronUpIcon from '@lucide/svelte/icons/chevron-up';
	import type { HTMLButtonAttributes } from 'svelte/elements';
	import {
		buttonVariants,
		type ButtonSize,
		type ButtonVariant
	} from '#lib/components/button/variants.js';
	import { cn, type WithElementRef } from '#lib/utils.js';
	import { useCarousel } from './context.svelte.js';
	import { useStrings } from '#lib/components/strings/context.js';

	let {
		ref = $bindable(null),
		variant = 'secondary',
		size = 'icon',
		'aria-label': ariaLabel,
		class: className,
		onclick,
		children,
		...restProps
	}: WithElementRef<HTMLButtonAttributes, HTMLButtonElement> & {
		variant?: ButtonVariant;
		size?: ButtonSize;
	} = $props();

	const strings = useStrings();

	const carousel = useCarousel();
</script>

<!-- A secondary icon button, disabled at the first slide. Place it with Next wherever suits the layout,
     e.g. under the slides. -->
<button
	bind:this={ref}
	type="button"
	data-slot="carousel-previous"
	aria-label={ariaLabel ?? strings.previousSlide}
	disabled={!carousel.canScrollPrev}
	class={cn(buttonVariants({ variant, size }), className)}
	onclick={(e) => {
		onclick?.(e);
		carousel.scrollPrev();
	}}
	{...restProps}
>
	{#if children}
		{@render children()}
	{:else if carousel.orientation === 'horizontal'}
		<ChevronLeftIcon />
	{:else}
		<ChevronUpIcon />
	{/if}
</button>
