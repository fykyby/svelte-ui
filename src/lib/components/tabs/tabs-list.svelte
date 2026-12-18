<script lang="ts">
	import { Tabs as TabsPrimitive } from 'bits-ui';
	import { cn } from '#lib/utils.js';
	import { tabsListVariants, tabsPillClass, type TabsListVariant } from './variants.js';

	let {
		ref = $bindable(null),
		variant = 'default',
		class: className,
		children,
		...restProps
	}: TabsPrimitive.ListProps & {
		variant?: TabsListVariant;
	} = $props();

	type Rect = { x: number; y: number; w: number; h: number };
	let rect = $state<Rect | null>(null);
	// Only animate after the first measurement, so the indicator doesn't slide in on page load.
	let animate = $state(false);
	// The tabs are wider than the room the list has, so the row scrolls (see variants.ts).
	let overflowing = $state(false);

	function findActive(list: HTMLElement) {
		for (const el of list.querySelectorAll<HTMLElement>(
			'[data-slot="tabs-trigger"][data-state="active"]'
		)) {
			if (el.closest('[data-slot="tabs-list"]') === list) return el;
		}
		return null;
	}

	$effect(() => {
		const list = ref;
		if (!list) return;

		const measure = () => {
			// Measured from the tabs, not scrollWidth, which also counts the indicator mid-slide.
			let end = 0;
			for (const el of list.querySelectorAll<HTMLElement>('[data-slot="tabs-trigger"]')) {
				if (el.closest('[data-slot="tabs-list"]') === list) {
					end = Math.max(end, el.offsetLeft + el.offsetWidth);
				}
			}
			overflowing = end + parseFloat(getComputedStyle(list).paddingRight) > list.clientWidth + 1;

			const active = findActive(list);
			rect = active
				? {
						x: active.offsetLeft,
						y: active.offsetTop,
						w: active.offsetWidth,
						h: active.offsetHeight
					}
				: null;
		};
		measure();

		const mutations = new MutationObserver(measure);
		mutations.observe(list, {
			subtree: true,
			childList: true,
			attributes: true,
			attributeFilter: ['data-state']
		});
		const resize = new ResizeObserver(measure);
		resize.observe(list);
		for (const child of list.children) resize.observe(child);

		const frame = requestAnimationFrame(() => requestAnimationFrame(() => (animate = true)));
		return () => {
			mutations.disconnect();
			resize.disconnect();
			cancelAnimationFrame(frame);
		};
	});

	const indicatorStyle = $derived.by(() => {
		if (!rect) return '';
		if (variant === 'line') {
			return `translate: ${rect.x}px ${rect.y + rect.h - 1}px; width: ${rect.w}px; height: 2px;`;
		}
		return `translate: ${rect.x}px ${rect.y}px; width: ${rect.w}px; height: ${rect.h}px;`;
	});
</script>

<TabsPrimitive.List
	bind:ref
	data-slot="tabs-list"
	data-variant={variant}
	data-ready={rect ? '' : undefined}
	data-overflowing={overflowing ? '' : undefined}
	class={cn(tabsListVariants({ variant }), className)}
	{...restProps}
>
	{#if rect}
		<span
			aria-hidden="true"
			data-slot="tabs-indicator"
			class={cn(
				'pointer-events-none absolute top-0 left-0 -z-10 rounded-control',
				variant === 'line' ? 'bg-foreground' : tabsPillClass,
				// In a scrolling row the spring's overshoot would be clipped at the edge, so glide instead.
				animate &&
					cn(
						'transition-[translate,width,height] duration-500',
						overflowing ? 'ease-glass' : 'ease-spring'
					)
			)}
			style={indicatorStyle}
		></span>
	{/if}
	{@render children?.()}
</TabsPrimitive.List>
