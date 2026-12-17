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
		// While open, an invisible strip fills the gap down to the panel, as wide as the panel
		// and lined up with it. Moving the pointer across the gap stays on the trigger, so the menu
		// doesn't close on the way to its links.
		'relative after:absolute after:top-full after:left-(--navigation-menu-bridge-left) after:hidden after:h-[calc(var(--navigation-menu-offset)+--spacing(1))] after:w-(--navigation-menu-panel-width) after:cursor-default data-[state=open]:after:block',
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
