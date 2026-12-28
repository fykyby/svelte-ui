<script lang="ts">
	import { Command as CommandPrimitive } from 'bits-ui';
	import SearchIcon from '@lucide/svelte/icons/search';
	import { useStrings } from '#lib/components/strings/context.js';
	import { cn } from '#lib/utils.js';

	let {
		ref = $bindable(null),
		value = $bindable(''),
		placeholder,
		class: className,
		...restProps
	}: CommandPrimitive.InputProps = $props();

	const strings = useStrings();
</script>

<!-- The icon and text line up with the rows' icons and text below. The list shows what is highlighted,
     and focus never leaves this field, so it has no focus ring. -->
<div
	data-slot="command-input"
	class={cn('flex h-12 shrink-0 items-center gap-2.5 border-b border-border px-5', className)}
>
	<SearchIcon aria-hidden="true" class="size-4 shrink-0 text-muted-foreground" />
	<CommandPrimitive.Input
		bind:ref
		bind:value
		placeholder={placeholder ?? strings.search}
		class="h-full min-w-0 flex-1 bg-transparent text-subhead outline-none placeholder:text-muted-foreground pointer-coarse:text-body"
		{...restProps}
	/>
</div>
