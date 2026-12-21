<script lang="ts">
	import type { HTMLAttributes } from 'svelte/elements';
	import { cn, type WithElementRef } from '#lib/utils.js';
	import { useCarousel } from './context.svelte.js';
	import { useStrings } from '#lib/components/strings/context.js';

	let {
		ref = $bindable(null),
		'aria-label': ariaLabel,
		class: className,
		...restProps
	}: WithElementRef<HTMLAttributes<HTMLDivElement>> = $props();

	const strings = useStrings();

	const carousel = useCarousel();
</script>

<!-- One dot per stop; the current one stretches into a pill. Each dot is a button 8px tall with a
     24px tap area around it (its ::after), 8px apart like tight pairs. -->
<div
	bind:this={ref}
	data-slot="carousel-dots"
	role="group"
	aria-label={ariaLabel ?? strings.slides}
	class={cn('flex items-center gap-2', className)}
	{...restProps}
>
	{#each carousel.scrollSnaps, i (i)}
		{@const current = i === carousel.selectedIndex}
		<button
			type="button"
			aria-label={strings.goToSlide(i + 1)}
			aria-current={current ? 'true' : undefined}
			class={cn(
				'relative h-2 rounded-control focus-ring transition-[width,background-color] duration-500 ease-spring after:absolute after:-inset-2',
				current ? 'w-6 bg-foreground' : 'w-2 bg-fill-strong hover:bg-muted-foreground'
			)}
			onclick={() => carousel.scrollTo(i)}
		></button>
	{/each}
</div>
