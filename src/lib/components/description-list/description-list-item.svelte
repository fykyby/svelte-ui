<script lang="ts">
	import type { HTMLAttributes } from 'svelte/elements';
	import ContentValue from '#lib/internal/content.svelte';
	import { cn, type Content, type WithElementRef } from '#lib/utils.js';

	let {
		ref = $bindable(null),
		term,
		class: className,
		children,
		...restProps
	}: WithElementRef<HTMLAttributes<HTMLDivElement>> & {
		/** The label. The value goes inside the item. */
		term: Content;
	} = $props();
</script>

<!-- One label and its value. In rows, the label sits above the value until there is room beside it. -->
<div
	bind:this={ref}
	data-slot="description-list-item"
	class={cn(
		'flex min-w-0 flex-col gap-1.5',
		'group-data-[variant=rows]/description-list:py-3 group-data-[variant=rows]/description-list:first:pt-0 group-data-[variant=rows]/description-list:last:pb-0',
		'group-data-[variant=rows]/description-list:@sm/description-list:grid group-data-[variant=rows]/description-list:@sm/description-list:grid-cols-[1fr_2fr] group-data-[variant=rows]/description-list:@sm/description-list:items-baseline group-data-[variant=rows]/description-list:@sm/description-list:gap-4',
		className
	)}
	{...restProps}
>
	<dt class="text-muted-foreground"><ContentValue value={term} /></dt>
	<dd class="min-w-0 wrap-break-word text-foreground">{@render children?.()}</dd>
</div>
