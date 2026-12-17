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

<!-- The current page: not a link. -->
<span
	bind:this={ref}
	data-slot="breadcrumb-page"
	aria-current="page"
	class={cn('font-medium text-foreground', className)}
	{...restProps}
>
	{@render children?.()}
</span>
