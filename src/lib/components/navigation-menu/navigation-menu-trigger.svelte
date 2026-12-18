<script lang="ts">
	import { NavigationMenu as NavigationMenuPrimitive } from 'bits-ui';
	import ChevronDownIcon from '@lucide/svelte/icons/chevron-down';
	import { cn, type WithoutChild } from '#lib/utils.js';
	import { triggerVariants } from './variants.js';

	let {
		ref = $bindable(null),
		class: className,
		children,
		...restProps
	}: WithoutChild<NavigationMenuPrimitive.TriggerProps> = $props();
</script>

<NavigationMenuPrimitive.Trigger
	bind:ref
	data-slot="navigation-menu-trigger"
	class={cn(
		triggerVariants(),
		// While open, an invisible bridge fills the gap down to the panel and the panel's own area
		// (sized in navigation-menu.svelte), with the panel's corners. The pointer stays on the
		// trigger on its way to the links, even while the panel is still gliding into place.
		'relative after:absolute after:top-full after:left-(--navigation-menu-bridge-left) after:hidden after:h-[calc(var(--navigation-menu-offset)+--spacing(1)+var(--navigation-menu-bridge-height))] after:w-(--navigation-menu-bridge-width) after:cursor-default after:rounded-b-panel data-[state=open]:after:block',
		className
	)}
	{...restProps}
>
	{@render children?.()}
	<!-- Turns like Accordion's chevron. -->
	<ChevronDownIcon
		aria-hidden="true"
		class="size-3 transition-transform duration-500 ease-glass group-data-[state=open]/navigation-menu-trigger:rotate-180"
	/>
</NavigationMenuPrimitive.Trigger>
