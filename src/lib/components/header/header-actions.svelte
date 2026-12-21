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

<!-- Buttons on the right: sign in, a call to action, the theme toggle. -->
<div
	bind:this={ref}
	data-slot="header-actions"
	class={cn('ml-auto flex shrink-0 items-center gap-2 md:gap-3', className)}
	{...restProps}
>
	{@render children?.()}
</div>
