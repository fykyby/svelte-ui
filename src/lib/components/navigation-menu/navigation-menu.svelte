<script lang="ts">
	import { NavigationMenu as NavigationMenuPrimitive } from 'bits-ui';
	import { cn } from '#lib/utils.js';
	import { COLLISION_PADDING } from '#lib/internal/floating.js';
	import { useStrings } from '#lib/components/strings/context.js';

	let {
		ref = $bindable(null),
		value = $bindable(''),
		delayDuration = 50,
		'aria-label': ariaLabel,
		class: className,
		children,
		...restProps
	}: NavigationMenuPrimitive.RootProps = $props();

	const strings = useStrings();

	// The panel is centered under the open menu's trigger, unless that would push it past the
	// window's edge: then it shifts just enough to stay 12px inside. Moving to another menu glides it
	// there; opening from closed puts it in place at once.
	let left = $state(0);
	let viewport = $state<HTMLElement | null>(null);
	let windowWidth = $state(0);
	let glide = $state(false);
	let panelWidth = $state(0);
	let panelHeight = $state(0);
	// From the trigger's bottom to the root's: 0 on its own, more when the root is taller than its
	// triggers (in Header, it fills the bar, so the panel opens below the bar).
	let offset = $state(0);
	// The hover bridge under the open trigger covers the gap and the whole panel where it's heading,
	// from the trigger's left edge. Moving between menus, the panel takes 500ms to glide there; the
	// bridge is there at once, so a pointer that heads down early still has something to stay on.
	// The panel sits above it, so once the panel arrives, its links get the hover and clicks.
	let bridgeLeft = $state(0);
	let bridgeWidth = $state(0);
	let bridgeHeight = $state(0);
	let previous = '';

	// The panel mounts at 0×0 and gets its size a frame later. If its open animation starts at 0×0,
	// Chromium keeps showing that empty first drawing until the animation ends, so the links show
	// up late. Start the animation once the panel has a size.
	let sized = $state(false);
	$effect(() => {
		const el = viewport;
		if (!el) {
			sized = false;
			return;
		}
		const observer = new ResizeObserver(([entry]) => {
			if (entry && entry.contentRect.height > 0) sized = true;
		});
		observer.observe(el);
		return () => observer.disconnect();
	});
	$effect(() => {
		const open = value;
		void windowWidth;
		const measured = panelWidth;
		const measuredHeight = panelHeight;
		const trigger = open
			? ref?.querySelector<HTMLElement>(
					`[data-slot="navigation-menu-trigger"][data-value="${CSS.escape(open)}"]`
				)
			: null;
		if (ref && trigger) {
			const t = trigger.getBoundingClientRect();
			const r = ref.getBoundingClientRect();
			// The width the panel is heading to, not the one it has mid-resize.
			const width =
				parseFloat(
					viewport?.style.getPropertyValue('--bits-navigation-menu-viewport-width') ?? ''
				) || measured;
			const height =
				parseFloat(
					viewport?.style.getPropertyValue('--bits-navigation-menu-viewport-height') ?? ''
				) || measuredHeight;
			const room = document.documentElement.clientWidth;
			const centered = t.left + t.width / 2 - width / 2;
			const onScreen = Math.max(
				COLLISION_PADDING,
				Math.min(centered, room - COLLISION_PADDING - width)
			);
			left = onScreen - r.left;
			bridgeLeft = onScreen - t.left;
			bridgeWidth = width;
			bridgeHeight = height;
			offset = r.bottom - t.bottom;
		}
		// Glide only when moving between menus, not when the first size comes in.
		if (open !== previous) glide = !!previous && !!open;
		previous = open;
	});
</script>

<svelte:window bind:innerWidth={windowWidth} />

<!-- Site navigation with menus of links. All menus open in one shared panel (the viewport), which
     resizes as you move between them. delayDuration: a short hover delay, so the panel follows the
     pointer quickly but a pointer just passing over doesn't open it. -->
<NavigationMenuPrimitive.Root
	bind:ref
	bind:value
	{delayDuration}
	data-slot="navigation-menu"
	aria-label={ariaLabel ?? strings.mainNavigation}
	class={cn('relative z-10 flex max-w-max items-center', className)}
	style="--navigation-menu-offset: {offset}px; --navigation-menu-bridge-left: {bridgeLeft}px; --navigation-menu-bridge-width: {bridgeWidth}px; --navigation-menu-bridge-height: {bridgeHeight}px"
	{...restProps}
>
	{@render children?.()}
	<!-- POPOVER_GAP (4px, mt-1) below the root (the triggers, or Header's bar), like every popover. The wrapper
	     covers that gap, so it lets the pointer through to the open trigger's bridge below it. -->
	<div
		class={cn(
			'pointer-events-none absolute top-full z-50 flex',
			glide && 'transition-[left] duration-500 ease-spring'
		)}
		style:left="{left}px"
		bind:clientWidth={panelWidth}
		bind:clientHeight={panelHeight}
	>
		<NavigationMenuPrimitive.Viewport
			bind:ref={viewport}
			data-slot="navigation-menu-viewport"
			class={cn(
				'pointer-events-auto relative mt-1 h-(--bits-navigation-menu-viewport-height) w-(--bits-navigation-menu-viewport-width) overflow-hidden rounded-panel glass-thick',
				sized ? 'popover-motion' : 'opacity-0',
				// Resize only between menus. On open the size arrives a frame after the panel, and some
				// browsers would grow it from 0, revealing the links slowly.
				glide && 'transition-[width,height] duration-500 ease-spring'
			)}
		/>
	</div>
</NavigationMenuPrimitive.Root>
