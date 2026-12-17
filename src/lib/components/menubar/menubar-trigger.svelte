<script lang="ts">
	import { Menubar as MenubarPrimitive } from 'bits-ui';
	import { cn } from '#lib/utils.js';

	let {
		ref = $bindable(null),
		class: className,
		...restProps
	}: MenubarPrimitive.TriggerProps = $props();
</script>

<!-- A pill in the bar: a hover fill, and the stronger selected fill while its menu is open. -->
<MenubarPrimitive.Trigger
	bind:ref
	data-slot="menubar-trigger"
	class={cn(
		'flex h-8 items-center rounded-control px-3.5 text-subhead font-medium whitespace-nowrap focus-ring transition-colors duration-200 ease-glass outline-none select-none hover:bg-fill data-[state=open]:bg-fill-strong',
		className
	)}
	{...restProps}
/>
