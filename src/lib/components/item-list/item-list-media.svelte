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

<!-- An avatar, image or icon at the start of a row. An icon gets a circle, as big as an avatar. -->
<div
	bind:this={ref}
	data-slot="item-list-media"
	class={cn(
		"flex shrink-0 items-center justify-center has-[>svg]:size-9 has-[>svg]:rounded-control has-[>svg]:bg-fill-strong has-[>svg]:text-muted-foreground [&>svg:not([class*='size-'])]:size-4",
		className
	)}
	{...restProps}
>
	{@render children?.()}
</div>
