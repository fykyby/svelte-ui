<script lang="ts">
	import { cn, type WithElementRef } from '#lib/utils.js';
	import type { HTMLAttributes } from 'svelte/elements';

	let {
		ref = $bindable(null),
		class: className,
		children,
		...restProps
	}: WithElementRef<HTMLAttributes<HTMLParagraphElement>> = $props();
</script>

<p
	bind:this={ref}
	data-slot="empty-state-description"
	class={cn('text-subhead leading-relaxed text-balance text-muted-foreground', className)}
	{...restProps}
>
	{@render children?.()}
</p>
