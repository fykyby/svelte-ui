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

<!-- An icon in File upload's circle. Decorative: the title says what's missing. -->
<div
	bind:this={ref}
	data-slot="empty-state-icon"
	aria-hidden="true"
	class={cn(
		"flex size-10 shrink-0 items-center justify-center rounded-control bg-fill-strong text-muted-foreground [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
		className
	)}
	{...restProps}
>
	{@render children?.()}
</div>
