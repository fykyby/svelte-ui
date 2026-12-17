<script lang="ts" module>
	import type { VariantProps } from 'tailwind-variants';
	import { tv } from '#lib/utils.js';

	export const tabsListVariants = tv({
		base: 'group/tabs-list relative isolate inline-flex w-fit items-center justify-center text-muted-foreground group-data-vertical/tabs:h-fit group-data-vertical/tabs:flex-col group-data-vertical/tabs:items-stretch',
		variants: {
			variant: {
				/** Segmented control: a glass track with a sliding pill. */
				default: 'glass-thin gap-0.5 rounded-control p-1 group-data-horizontal/tabs:h-10',
				/** Underline tabs: a sliding bar under the active tab. */
				line: 'gap-1 border-b border-border pb-px group-data-horizontal/tabs:h-10'
			}
		},
		defaultVariants: {
			variant: 'default'
		}
	});

	export type TabsListVariant = VariantProps<typeof tabsListVariants>['variant'];

	/** Look of the active pill. Shared with the trigger's no-JS fallback so both match. */
	export const tabsPillClass =
		'bg-white dark:bg-white/15 shadow-[inset_0_1px_0_0_var(--glass-highlight),0_0_0_1px_var(--glass-edge),var(--elevation-sm)]';
</script>

<script lang="ts">
	import { Tabs as TabsPrimitive } from 'bits-ui';
	import { cn } from '#lib/utils.js';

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
				animate && 'transition-[translate,width,height] duration-500 ease-spring'
			)}
			style={indicatorStyle}
		></span>
	{/if}
	{@render children?.()}
</TabsPrimitive.List>
