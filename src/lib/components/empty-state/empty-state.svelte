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

<!-- What to show where there is nothing yet: no projects, no search results. It has no surface of its
     own, so it fits in a card, a table or on the page. -->
<div
	bind:this={ref}
	data-slot="empty-state"
	class={cn(
		'flex w-full flex-col items-center gap-4 p-(--card-padding) text-center text-subhead whitespace-normal text-foreground',
		className
	)}
	{...restProps}
>
	{@render children?.()}
</div>
