<script lang="ts">
	import { ToggleGroup as ToggleGroupPrimitive } from 'bits-ui';
	import { cn } from '#lib/utils.js';

	let {
		ref = $bindable(null),
		size = 'default',
		class: className,
		...restProps
	}: ToggleGroupPrimitive.ItemProps & {
		/** `icon` makes a round item for a lone icon. Give it an aria-label. */
		size?: 'default' | 'icon';
	} = $props();
</script>

<!-- Looks like a tab. A chosen item draws its own pill unless the group's sliding one is there. -->
<ToggleGroupPrimitive.Item
	bind:ref
	data-slot="toggle-group-item"
	class={cn(
		"inline-flex h-8 flex-1 items-center justify-center gap-1.5 rounded-control text-subhead font-medium whitespace-nowrap text-muted-foreground focus-ring transition-[color,background-color,box-shadow] duration-300 ease-glass select-none hover:text-foreground disabled:pointer-events-none disabled:opacity-40 has-data-[icon=inline-end]:pr-3 has-data-[icon=inline-start]:pl-3 data-[orientation=vertical]:flex-none data-[state=on]:text-foreground [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
		size === 'icon' ? 'w-8 flex-none px-0' : 'px-4',
		'in-[[data-slot=toggle-group]:not([data-sliding])]:data-[state=on]:bg-white in-[[data-slot=toggle-group]:not([data-sliding])]:data-[state=on]:shadow-[inset_0_1px_0_0_var(--glass-highlight),0_0_0_1px_var(--glass-edge),var(--elevation-sm)] dark:in-[[data-slot=toggle-group]:not([data-sliding])]:data-[state=on]:bg-white/15',
		className
	)}
	{...restProps}
/>
