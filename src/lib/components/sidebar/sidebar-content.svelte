<script lang="ts">
	import type { HTMLAttributes } from 'svelte/elements';
	import { cn, type WithElementRef } from '#lib/utils.js';

	let {
		ref = $bindable(null),
		class: className,
		children,
		...restProps
	}: WithElementRef<HTMLAttributes<HTMLDivElement>, HTMLDivElement> = $props();
</script>

<div
	bind:this={ref}
	data-slot="sidebar-content"
	class={cn(
		'flex min-h-0 flex-1 flex-col gap-4 overflow-x-hidden overflow-y-auto p-2 group-data-[collapsible=icon]/sidebar:overflow-hidden',
		className
	)}
	{...restProps}
>
	{@render children?.()}
</div>
