<script lang="ts">
	import { Tabs as TabsPrimitive } from 'bits-ui';
	import { cn } from '#lib/utils.js';

	let {
		ref = $bindable(null),
		class: className,
		...restProps
	}: TabsPrimitive.TriggerProps = $props();
</script>

<!-- The active background is drawn by the sliding indicator in TabsList.
     Before it has measured (SSR / no JS), the active trigger paints its own pill instead. -->
<TabsPrimitive.Trigger
	bind:ref
	data-slot="tabs-trigger"
	class={cn(
		"relative inline-flex h-full flex-1 items-center justify-center gap-1.5 rounded-control px-4 text-subhead font-medium whitespace-nowrap text-muted-foreground focus-ring transition-colors duration-300 ease-glass group-data-vertical/tabs:w-full group-data-vertical/tabs:justify-start group-data-vertical/tabs:py-2 hover:text-foreground disabled:pointer-events-none disabled:opacity-40 has-data-[icon=inline-end]:pr-3 has-data-[icon=inline-start]:pl-3 data-active:text-foreground [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
		'group-data-[variant=line]/tabs-list:rounded-none group-data-[variant=line]/tabs-list:px-3',
		'in-[[data-slot=tabs-list][data-variant=default]:not([data-ready])]:data-active:bg-white in-[[data-slot=tabs-list][data-variant=default]:not([data-ready])]:data-active:shadow-[inset_0_1px_0_0_var(--glass-highlight),0_0_0_1px_var(--glass-edge),var(--elevation-sm)] dark:in-[[data-slot=tabs-list][data-variant=default]:not([data-ready])]:data-active:bg-white/15',
		className
	)}
	{...restProps}
/>
