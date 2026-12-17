<script lang="ts">
	import { Collapsible as CollapsiblePrimitive } from 'bits-ui';
	import { cn } from '#lib/utils.js';

	let {
		ref = $bindable(null),
		open = $bindable(false),
		class: className,
		...restProps
	}: CollapsiblePrimitive.RootProps = $props();
</script>

<!-- One section that shows and hides. For several, use Accordion. -->
<CollapsiblePrimitive.Root
	bind:ref
	bind:open
	data-slot="collapsible"
	class={cn(className)}
	{...restProps}
/>
