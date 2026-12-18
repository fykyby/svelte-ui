<script lang="ts">
	import { NavigationMenu as NavigationMenuPrimitive } from 'bits-ui';
	import { cn, type WithoutChild } from '#lib/utils.js';

	let {
		ref = $bindable(null),
		class: className,
		children,
		...restProps
	}: WithoutChild<NavigationMenuPrimitive.ContentProps> = $props();
</script>

<!-- Shown in the shared panel. Moving between menus slides the content toward the side you came
     from. The panel sizes itself to the content's first child, so everything sits in one wrapper,
     with a menu's 8px padding around its rows. Content on its way out ignores the pointer: the
     panel glides under a still pointer, and hovering the old menu's content would close the menu. -->
<NavigationMenuPrimitive.Content
	bind:ref
	data-slot="navigation-menu-content"
	class="absolute top-0 left-0 duration-300 ease-glass data-[motion=from-end]:slide-in-from-right-8 data-[motion=from-start]:slide-in-from-left-8 data-[motion=to-end]:slide-out-to-right-8 data-[motion=to-start]:slide-out-to-left-8 data-[motion^=from-]:animate-in data-[motion^=from-]:fade-in data-[motion^=to-]:pointer-events-none data-[motion^=to-]:animate-out data-[motion^=to-]:fade-out"
	{...restProps}
>
	<div class={cn('p-2', className)}>
		{@render children?.()}
	</div>
</NavigationMenuPrimitive.Content>
