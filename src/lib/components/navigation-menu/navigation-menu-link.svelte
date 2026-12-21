<script lang="ts">
	import { NavigationMenu as NavigationMenuPrimitive } from 'bits-ui';
	import { cn, type WithoutChild } from '#lib/utils.js';
	import { triggerVariants } from './variants.js';

	let {
		ref = $bindable(null),
		variant = 'row',
		description,
		class: className,
		children,
		...restProps
	}: WithoutChild<NavigationMenuPrimitive.LinkProps> & {
		/** `row`: a link in a menu, like a menu item. `top`: a link in the list, beside the triggers. */
		variant?: 'row' | 'top';
		/** A line under the label, for rows. */
		description?: string;
	} = $props();
</script>

<NavigationMenuPrimitive.Link
	bind:ref
	data-slot="navigation-menu-link"
	class={cn(
		variant === 'top'
			? triggerVariants()
			: 'flex flex-col gap-0.5 rounded-item px-3 py-2.5 text-subhead font-medium text-foreground focus-ring transition-colors duration-150 ease-glass outline-none hover:bg-accent hover:text-accent-foreground data-active:bg-accent data-active:text-accent-foreground',
		className
	)}
	{...restProps}
>
	{@render children?.()}
	{#if description}
		<span class="text-footnote font-normal text-muted-foreground">{description}</span>
	{/if}
</NavigationMenuPrimitive.Link>
