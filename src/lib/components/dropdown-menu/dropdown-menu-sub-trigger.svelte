<script lang="ts">
	import { DropdownMenu as DropdownMenuPrimitive } from 'bits-ui';
	import ChevronRightIcon from '@lucide/svelte/icons/chevron-right';
	import { cn } from '#lib/utils.js';

	let {
		ref = $bindable(null),
		class: className,
		inset,
		children,
		...restProps
	}: DropdownMenuPrimitive.SubTriggerProps & {
		inset?: boolean;
	} = $props();
</script>

<!-- While its submenu is open, an invisible strip stretches the row over the menu's 8px padding on
     both sides. Bits UI closes a submenu when the pointer stalls for 100ms on the way to it; on the
     strip the pointer is still on this row, and past the menu's edge it is already in the submenu
     (see SubContent). Like Navigation menu's hover bridge. -->
<DropdownMenuPrimitive.SubTrigger
	bind:ref
	data-slot="dropdown-menu-sub-trigger"
	data-inset={inset}
	class={cn(
		"relative flex items-center gap-2.5 rounded-item px-3 py-2 text-subhead outline-hidden transition-colors duration-150 select-none after:absolute after:-inset-x-2 after:inset-y-0 after:hidden after:cursor-default data-highlighted:bg-accent data-highlighted:text-accent-foreground data-inset:pl-9 data-open:bg-accent data-open:after:block data-disabled:pointer-events-none data-disabled:opacity-40 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg]:text-muted-foreground [&_svg:not([class*='size-'])]:size-4",
		className
	)}
	{...restProps}
>
	{@render children?.()}
	<ChevronRightIcon class="cn-rtl-flip ml-auto" />
</DropdownMenuPrimitive.SubTrigger>
