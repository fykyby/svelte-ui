<script lang="ts">
	import { Command as CommandPrimitive } from 'bits-ui';
	import { cn } from '#lib/utils.js';

	let {
		ref = $bindable(null),
		class: className,
		...restProps
	}: CommandPrimitive.EmptyProps = $props();
</script>

<!-- Shown when nothing matches. Padded like an item. -->
<CommandPrimitive.Empty
	bind:ref
	data-slot="command-empty"
	class={cn('px-3 py-2 text-subhead text-muted-foreground', className)}
	{...restProps}
/>
