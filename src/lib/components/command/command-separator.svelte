<script lang="ts">
	import { Command as CommandPrimitive } from 'bits-ui';
	import { cn } from '#lib/utils.js';

	let {
		ref = $bindable(null),
		class: className,
		...restProps
	}: CommandPrimitive.SeparatorProps = $props();
</script>

<!-- A line between groups. Hidden while searching. -->
<CommandPrimitive.Separator
	bind:ref
	data-slot="command-separator"
	class={cn('-mx-2 my-1.5 h-px bg-border', className)}
	{...restProps}
/>
