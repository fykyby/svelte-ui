<script lang="ts">
	import { cn, type WithElementRef } from '#lib/utils.js';
	import type { HTMLAttributes } from 'svelte/elements';

	let {
		ref = $bindable(null),
		class: className,
		children,
		...restProps
	}: WithElementRef<HTMLAttributes<HTMLDivElement>> = $props();

	// The addon looks like part of the field, so clicking it goes to the input.
	function focusInput(e: MouseEvent) {
		if ((e.target as Element).closest('button, a')) return;
		const input = ref?.parentElement?.querySelector<HTMLInputElement>(':scope > input');
		if (!input) return;
		e.preventDefault();
		input.focus();
	}
</script>

<!-- An icon, a short text or keys before or after the input. Screen readers don't tie it to the
     input, so name the unit in the label too if it matters. -->
<div
	bind:this={ref}
	data-slot="input-group-addon"
	role="presentation"
	onmousedown={focusInput}
	class={cn(
		"flex shrink-0 cursor-text items-center gap-1 text-muted-foreground select-none first:pl-4 last:pr-4 has-[>svg]:first:pl-3.5 has-[>svg]:last:pr-3.5 [&>svg]:shrink-0 [&>svg:not([class*='size-'])]:size-4",
		className
	)}
	{...restProps}
>
	{@render children?.()}
</div>
