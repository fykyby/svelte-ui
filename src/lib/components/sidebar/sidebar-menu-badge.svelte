<script lang="ts">
	import type { HTMLAttributes } from 'svelte/elements';
	import { cn, type WithElementRef } from '#lib/utils.js';

	let {
		ref = $bindable(null),
		class: className,
		children,
		...restProps
	}: WithElementRef<HTMLAttributes<HTMLSpanElement>, HTMLSpanElement> = $props();
</script>

<!-- A count or status at the end of a MenuButton. Hidden while collapsed to icons. -->
<span
	bind:this={ref}
	data-slot="sidebar-menu-badge"
	class={cn(
		'ml-auto shrink-0 text-caption font-medium text-muted-foreground tabular-nums group-data-[collapsible=icon]/sidebar:hidden',
		className
	)}
	{...restProps}
>
	{@render children?.()}
</span>
