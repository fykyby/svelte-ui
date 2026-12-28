<script lang="ts">
	import { Tabs as TabsPrimitive } from 'bits-ui';
	import { pillClass, SlidingPill } from '#lib/internal/sliding-pill.svelte.js';
	import { cn } from '#lib/utils.js';
	import { tabsListVariants, type TabsListVariant } from './variants.js';

	let {
		ref = $bindable(null),
		variant = 'default',
		class: className,
		children,
		...restProps
	}: TabsPrimitive.ListProps & {
		variant?: TabsListVariant;
	} = $props();

	const pill = new SlidingPill(
		() => ref,
		'[data-slot="tabs-list"]',
		'[data-slot="tabs-trigger"]',
		'[data-state="active"]'
	);

	const indicatorStyle = $derived.by(() => {
		const rect = pill.rect;
		if (rect && variant === 'line') {
			return `translate: ${rect.x}px ${rect.y + rect.h - 1}px; width: ${rect.w}px; height: 2px;`;
		}
		return pill.style;
	});
</script>

<TabsPrimitive.List
	bind:ref
	data-slot="tabs-list"
	data-variant={variant}
	data-ready={pill.rect ? '' : undefined}
	data-overflowing={pill.overflowing ? '' : undefined}
	class={cn(tabsListVariants({ variant }), className)}
	{...restProps}
>
	{#if pill.rect}
		<span
			aria-hidden="true"
			data-slot="tabs-indicator"
			class={cn(
				'pointer-events-none absolute top-0 left-0 -z-10 rounded-control',
				variant === 'line' ? 'bg-foreground' : pillClass,
				pill.motionClass
			)}
			style={indicatorStyle}
		></span>
	{/if}
	{@render children?.()}
</TabsPrimitive.List>
