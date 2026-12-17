<script lang="ts">
	import { NavigationMenu as NavigationMenuPrimitive } from 'bits-ui';
	import { cn } from '#lib/utils.js';

	let {
		ref = $bindable(null),
		class: className,
		...restProps
	}: NavigationMenuPrimitive.ListProps = $props();
</script>

<!-- gap-1: the same as Header.Nav's links. -->
<NavigationMenuPrimitive.List
	bind:ref
	data-slot="navigation-menu-list"
	class={cn('flex items-center gap-1', className)}
	{...restProps}
/>
