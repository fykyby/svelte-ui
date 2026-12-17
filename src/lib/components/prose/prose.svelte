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

<!-- Styles the plain HTML inside it (headings, lists, code, tables…). Set max-w-none to drop
     the 68ch reading width. -->
<div bind:this={ref} data-slot="prose" class={cn('prose', className)} {...restProps}>
	{@render children?.()}
</div>
