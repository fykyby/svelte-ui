<script lang="ts">
	import type { HTMLAttributes } from 'svelte/elements';
	import EllipsisIcon from '@lucide/svelte/icons/ellipsis';
	import { cn, type WithElementRef } from '#lib/utils.js';
	import { useStrings } from '#lib/components/strings/context.js';

	let {
		ref = $bindable(null),
		class: className,
		...restProps
	}: WithElementRef<HTMLAttributes<HTMLSpanElement>, HTMLSpanElement> = $props();

	const strings = useStrings();
</script>

<!-- Stands in for skipped steps. Wrap it in a DropdownMenu trigger to list them. -->
<span
	bind:this={ref}
	data-slot="breadcrumb-ellipsis"
	class={cn('flex size-5 items-center justify-center [&>svg]:size-4', className)}
	{...restProps}
>
	<EllipsisIcon aria-hidden="true" />
	<span class="sr-only">{strings.morePages}</span>
</span>
