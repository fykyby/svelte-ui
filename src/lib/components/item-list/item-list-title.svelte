<script lang="ts">
	import Link from '#lib/components/link/link.svelte';
	import { cn, type WithElementRef } from '#lib/utils.js';
	import type { HTMLAttributes } from 'svelte/elements';

	let {
		ref = $bindable(null),
		href,
		class: className,
		children,
		...restProps
	}: WithElementRef<HTMLAttributes<HTMLDivElement>> & {
		/** Link the row. All of it is clickable; controls in Actions still work on their own. */
		href?: string;
	} = $props();
</script>

<!-- With an href, the title is the link and its ::after stretches over the row, as in Posts. -->
<div
	bind:this={ref}
	data-slot="item-list-title"
	class={cn('font-medium text-foreground', className)}
	{...restProps}
>
	{#if href}
		<Link {href} variant="subtle" class="after:absolute after:inset-0">
			{@render children?.()}
		</Link>
	{:else}
		{@render children?.()}
	{/if}
</div>
