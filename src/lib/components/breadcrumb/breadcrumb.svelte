<script lang="ts">
	import type { HTMLAttributes } from 'svelte/elements';
	import { cn, type WithElementRef } from '#lib/utils.js';

	let {
		ref = $bindable(null),
		'aria-label': ariaLabel = 'Breadcrumb',
		class: className,
		children,
		...restProps
	}: WithElementRef<HTMLAttributes<HTMLElement>> = $props();
</script>

<!-- Where the current page sits in the site. Put a List inside. -->
<nav
	bind:this={ref}
	data-slot="breadcrumb"
	aria-label={ariaLabel}
	class={cn(className)}
	{...restProps}
>
	{@render children?.()}
</nav>
