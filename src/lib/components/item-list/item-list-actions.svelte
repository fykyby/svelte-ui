<script lang="ts">
	import { cn, type WithElementRef } from '#lib/utils.js';
	import type { HTMLAttributes } from 'svelte/elements';

	let {
		ref = $bindable(null),
		class: className,
		children,
		...restProps
	}: WithElementRef<HTMLAttributes<HTMLDivElement>> = $props();
</script>

<!-- Controls or details at the end of a row. Sits above a linked title, so its controls work. -->
<div
	bind:this={ref}
	data-slot="item-list-actions"
	class={cn('relative flex shrink-0 items-center gap-3', className)}
	{...restProps}
>
	{@render children?.()}
</div>
