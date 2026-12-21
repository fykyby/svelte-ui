<script lang="ts">
	import ChevronRightIcon from '@lucide/svelte/icons/chevron-right';
	import ChevronDownIcon from '@lucide/svelte/icons/chevron-down';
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

<!-- A secondary icon button, disabled at the last slide. -->
<button
	bind:this={ref}
	type="button"
	data-slot="carousel-next"
	aria-label={ariaLabel ?? strings.nextSlide}
	disabled={!carousel.canScrollNext}
	class={cn(buttonVariants({ variant, size }), className)}
	onclick={(e) => {
		onclick?.(e);
		carousel.scrollNext();
	}}
	{...restProps}
>
	{#if children}
		{@render children()}
	{:else if carousel.orientation === 'horizontal'}
		<ChevronRightIcon />
	{:else}
		<ChevronDownIcon />
	{/if}
</button>
