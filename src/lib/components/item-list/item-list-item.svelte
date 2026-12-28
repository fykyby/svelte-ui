<script lang="ts">
	import { cn, type WithElementRef } from '#lib/utils.js';
	import type { HTMLLiAttributes } from 'svelte/elements';

	let {
		ref = $bindable(null),
		class: className,
		children,
		...restProps
	}: WithElementRef<HTMLLiAttributes> = $props();
</script>

<!-- One row. With a linked Title, the whole row is clickable; on a card it also gets Table's hover
     fill. -->
<li
	bind:this={ref}
	data-slot="item-list-item"
	class={cn(
		'relative flex items-center gap-3 py-3 group-data-card/item-list:px-4 not-group-data-card/item-list:first:pt-0 not-group-data-card/item-list:last:pb-0 group-data-card/item-list:has-data-[slot=link]:hover:bg-fill',
		className
	)}
	{...restProps}
>
	{@render children?.()}
</li>
