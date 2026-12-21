<script lang="ts">
	import SearchIcon from '@lucide/svelte/icons/search';
	import type { HTMLInputAttributes } from 'svelte/elements';
	import { Input } from '#lib/components/input/index.js';
	import { cn, type WithElementRef } from '#lib/utils.js';
	import { useStrings } from '#lib/components/strings/context.js';

	let {
		ref = $bindable(null),
		value = $bindable(''),
		placeholder,
		class: className,
		...restProps
	}: WithElementRef<Omit<HTMLInputAttributes, 'type' | 'files' | 'value'>> & {
		/** The search text. */
		value?: string;
	} = $props();

	const strings = useStrings();
</script>

<!-- A search field for the top of the sidebar. Its icon and text sit where a row's do (12px and
     38px in), so they line up with the menu below. Hidden on the icon rail. -->
<div data-slot="sidebar-input" class="relative group-data-[collapsible=icon]/sidebar:hidden">
	<SearchIcon
		aria-hidden="true"
		class="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground"
	/>
	<Input
		bind:ref
		bind:value
		type="search"
		placeholder={placeholder ?? strings.search}
		aria-label={restProps['aria-label'] ?? placeholder ?? strings.search}
		class={cn('pl-9.5', className)}
		{...restProps}
	/>
</div>
