<script lang="ts">
	import { cn, type WithElementRef } from '#lib/utils.js';
	import type { HTMLAttributes } from 'svelte/elements';

	let {
		ref = $bindable(null),
		card = false,
		class: className,
		children,
		...restProps
	}: WithElementRef<HTMLAttributes<HTMLUListElement>> & {
		/** Put the list on its own glass card. Leave it off inside a Card. */
		card?: boolean;
	} = $props();
</script>

<!-- Rows split by a rule: members, settings, files. On a card, rows are padded like Table's cells.
     Without one, they line up with the text around the list. -->
<ul
	bind:this={ref}
	data-slot="item-list"
	data-card={card ? '' : undefined}
	class={cn(
		'group/item-list w-full divide-y divide-border text-subhead',
		card && 'overflow-hidden rounded-card glass',
		className
	)}
	{...restProps}
>
	{@render children?.()}
</ul>
