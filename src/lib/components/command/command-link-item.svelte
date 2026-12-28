<script lang="ts">
	import { Command as CommandPrimitive } from 'bits-ui';
	import { cn } from '#lib/utils.js';
	import { commandItem } from './variants.js';

	let {
		ref = $bindable(null),
		class: className,
		...restProps
	}: CommandPrimitive.LinkItemProps = $props();
</script>

<!-- An item that is a link, for going to a page. -->
<CommandPrimitive.LinkItem
	bind:ref
	data-slot="command-link-item"
	class={cn(commandItem, className)}
	{...restProps}
/>
