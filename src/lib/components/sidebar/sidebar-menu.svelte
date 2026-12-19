<script lang="ts">
	import type { HTMLAttributes } from 'svelte/elements';
	import { cn, type WithElementRef } from '#lib/utils.js';

	let {
		ref = $bindable(null),
		class: className,
		children,
		...restProps
	}: WithElementRef<HTMLAttributes<HTMLUListElement>, HTMLUListElement> = $props();
</script>

<ul
	bind:this={ref}
	data-slot="sidebar-menu"
	class={cn(
		// Under a Group's label (other markup, like a status message, may come between), 2px down: the
		// same gap as between rows.
		'flex min-w-0 flex-col gap-0.5 [[data-slot=sidebar-group-label]~&]:mt-0.5',
		className
	)}
	{...restProps}
>
	{@render children?.()}
</ul>
