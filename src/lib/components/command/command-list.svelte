<script lang="ts">
	import { Command as CommandPrimitive } from 'bits-ui';
	import { cn, type WithoutChild } from '#lib/utils.js';

	let {
		ref = $bindable(null),
		class: className,
		children,
		...restProps
	}: WithoutChild<CommandPrimitive.ListProps> = $props();
</script>

<!-- Scrolls past 320px, like a combobox's list. -->
<CommandPrimitive.List
	bind:ref
	data-slot="command-list"
	class={cn('max-h-80 min-h-0 scroll-py-2 overflow-x-hidden overflow-y-auto p-2', className)}
	{...restProps}
>
	<CommandPrimitive.Viewport>
		{@render children?.()}
	</CommandPrimitive.Viewport>
</CommandPrimitive.List>
