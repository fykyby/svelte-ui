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

<!-- One key, e.g. <Kbd.Root>⌘</Kbd.Root><Kbd.Root>K</Kbd.Root>. -->
<kbd
	bind:this={ref}
	data-slot="kbd"
	class={cn(
		'inline-flex h-5 min-w-5 items-center justify-center rounded-check bg-fill px-1 font-sans text-caption font-medium text-muted-foreground shadow-[inset_0_0_0_1px_var(--glass-edge),inset_0_-1px_0_0_var(--glass-edge)] [&_svg]:size-3',
		className
	)}
	{...restProps}
>
	{@render children?.()}
</kbd>
