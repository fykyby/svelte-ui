<script lang="ts">
	import type { HTMLAttributes } from 'svelte/elements';
	import Skeleton from '#lib/components/skeleton/skeleton.svelte';
	import { cn, type WithElementRef } from '#lib/utils.js';

	const uid = $props.id();
	let {
		ref = $bindable(null),
		icon = false,
		class: className,
		...restProps
	}: WithElementRef<HTMLAttributes<HTMLDivElement>, HTMLDivElement> & {
		/** Show a placeholder for the row's icon. */
		icon?: boolean;
	} = $props();

	// Rows of different lengths look like real labels. The width comes from the id, not
	// Math.random(), so the server and the browser draw the same one.
	const width = $derived(50 + ([...uid].reduce((sum, ch) => sum + ch.charCodeAt(0), 0) % 41));
</script>

<!-- A placeholder MenuButton while the menu's items load: same height and padding, so nothing
     moves when the real rows arrive. Hidden from screen readers; say "Loading" in a status. -->
<div
	bind:this={ref}
	data-slot="sidebar-menu-skeleton"
	aria-hidden="true"
	class={cn('flex h-10 items-center gap-2.5 overflow-hidden rounded-inset px-3', className)}
	{...restProps}
>
	{#if icon}
		<Skeleton class="size-4 shrink-0 rounded-check" />
	{/if}
	<Skeleton class="h-4 flex-1 rounded-control" style="max-width: {width}%" />
</div>
