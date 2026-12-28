<script lang="ts">
	import { Command as CommandPrimitive } from 'bits-ui';
	import { cn } from '#lib/utils.js';
	import { commandItem } from './variants.js';

	let {
		ref = $bindable(null),
		class: className,
		...restProps
	}: CommandPrimitive.ItemProps = $props();
</script>

<!-- Runs onSelect on a click or Enter. Matched by its text; add keywords for other words. -->
<CommandPrimitive.Item
	bind:ref
	data-slot="command-item"
	class={cn(commandItem, className)}
	{...restProps}
/>
