<script lang="ts">
	import type { HTMLAttributes } from 'svelte/elements';
	import { cn, type WithElementRef } from '#lib/utils.js';
	import { useStrings } from '#lib/components/strings/context.js';

	let {
		ref = $bindable(null),
		'aria-label': ariaLabel,
		class: className,
		children,
		...restProps
	}: WithElementRef<HTMLAttributes<HTMLElement>> = $props();

	const strings = useStrings();
</script>

<!-- Where the current page sits in the site. Put a List inside. -->
<nav
	bind:this={ref}
	data-slot="breadcrumb"
	aria-label={ariaLabel ?? strings.breadcrumb}
	class={cn(className)}
	{...restProps}
>
	{@render children?.()}
</nav>
