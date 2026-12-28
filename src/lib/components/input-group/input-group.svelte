<script lang="ts">
	import { cn, type WithElementRef } from '#lib/utils.js';
	import type { HTMLAttributes } from 'svelte/elements';

	let {
		ref = $bindable(null),
		class: className,
		children,
		...restProps
	}: WithElementRef<HTMLAttributes<HTMLDivElement>> = $props();

	// A 32px button sits 4px from the pill's end, like Date input's. Two in a row are 4px apart.
	const buttons =
		'[&>button]:mr-1 [&>button:first-child]:ml-1 [&>input~button~button]:-ml-2.5 [&>input~button]:shrink-0';
</script>

<!-- Input's pill with something beside the text: an icon, a prefix, a unit or a button. The pill
     shows the input's focus, invalid and disabled states. -->
<div
	bind:this={ref}
	data-slot="input-group"
	class={cn(
		'relative flex h-10 w-full min-w-0 items-center gap-2.5 rounded-control glass-thin text-subhead transition-[color,background-color,box-shadow,opacity] duration-200 ease-glass has-[>input:disabled]:opacity-40 has-[>input:focus-visible]:focus-ring-shown has-[>input[aria-invalid=true]]:invalid-ring-shown pointer-coarse:text-body',
		buttons,
		className
	)}
	{...restProps}
>
	{@render children?.()}
</div>
