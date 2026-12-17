<script lang="ts">
	import type { HTMLAnchorAttributes } from 'svelte/elements';
	import { cn, type WithElementRef } from '#lib/utils.js';

	let {
		ref = $bindable(null),
		href,
		class: className,
		children,
		...restProps
	}: WithElementRef<HTMLAnchorAttributes, HTMLElement> = $props();
</script>

<!-- Logo and name. With href it links home. -->
<svelte:element
	this={href ? 'a' : 'div'}
	bind:this={ref}
	{href}
	data-slot="header-brand"
	class={cn(
		'mr-2 flex shrink-0 items-center gap-2.5 rounded-control text-headline focus-ring [&_svg]:size-5',
		className
	)}
	{...restProps}
>
	{@render children?.()}
</svelte:element>
