<script lang="ts">
	import { cn, type WithElementRef } from '#lib/utils.js';
	import type { HTMLAttributes } from 'svelte/elements';

	let {
		ref = $bindable(null),
		variant = 'rows',
		class: className,
		children,
		...restProps
	}: WithElementRef<HTMLAttributes<HTMLDListElement>> & {
		/** `rows`: labels beside values, split by rules. `grid`: labels above values, in columns. */
		variant?: 'rows' | 'grid';
	} = $props();
</script>

<!-- Labels and their values: the details of an order, a customer or a project. The layout follows the
     list's own width, so it also works in a narrow card or sheet. -->
<dl
	bind:this={ref}
	data-slot="description-list"
	data-variant={variant}
	class={cn(
		'group/description-list @container/description-list w-full text-subhead',
		variant === 'rows'
			? 'divide-y divide-border'
			: 'grid grid-cols-[repeat(auto-fit,minmax(min(10rem,100%),1fr))] gap-6',
		className
	)}
	{...restProps}
>
	{@render children?.()}
</dl>
