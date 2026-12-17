<script lang="ts">
	import { cn, type WithElementRef } from '#lib/utils.js';
	import type { HTMLAttributes } from 'svelte/elements';

	let {
		ref = $bindable(null),
		class: className,
		children,
		...restProps
	}: WithElementRef<HTMLAttributes<HTMLElement>> = $props();
</script>

<!-- Inline code. Sized relative to the surrounding text, so it fits any text style. -->
<code
	bind:this={ref}
	data-slot="code"
	class={cn(
		'rounded-check bg-fill-strong px-[0.4em] py-[0.15em] font-mono text-[0.875em] [overflow-wrap:anywhere] text-foreground',
		className
	)}
	{...restProps}
>
	{@render children?.()}
</code>
