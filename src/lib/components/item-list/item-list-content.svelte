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

<!-- The row's title and description. Takes the room that is left. -->
<div
	bind:this={ref}
	data-slot="item-list-content"
	class={cn('flex min-w-0 flex-1 flex-col gap-1', className)}
	{...restProps}
>
	{@render children?.()}
</div>
