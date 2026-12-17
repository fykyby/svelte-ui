<script lang="ts">
	import type { HTMLAttributes } from 'svelte/elements';
	import { cn, type WithElementRef } from '#lib/utils.js';

	let {
		ref = $bindable(null),
		class: className,
		children,
		...restProps
	}: WithElementRef<HTMLAttributes<HTMLDivElement>> = $props();
</script>

<!-- Shown in place of the items when nothing matches. Padded like an item, so the panel keeps its
     height. -->
<div
	bind:this={ref}
	data-slot="combobox-empty"
	class={cn('px-3 py-2 text-subhead text-muted-foreground', className)}
	{...restProps}
>
	{@render children?.()}
</div>
