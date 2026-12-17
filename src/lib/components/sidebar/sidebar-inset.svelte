<script lang="ts">
	import type { HTMLAttributes } from 'svelte/elements';
	import { cn, type WithElementRef } from '#lib/utils.js';

	let {
		ref = $bindable(null),
		class: className,
		children,
		...restProps
	}: WithElementRef<HTMLAttributes<HTMLElement>, HTMLElement> = $props();
</script>

<!-- The page next to the sidebar. -->
<main
	bind:this={ref}
	data-slot="sidebar-inset"
	class={cn('relative flex min-w-0 flex-1 flex-col', className)}
	{...restProps}
>
	{@render children?.()}
</main>
