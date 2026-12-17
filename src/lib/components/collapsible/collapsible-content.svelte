<script lang="ts">
	import { Collapsible as CollapsiblePrimitive } from 'bits-ui';
	import { cn, type WithoutChild } from '#lib/utils.js';

	let {
		ref = $bindable(null),
		class: className,
		children,
		...restProps
	}: WithoutChild<CollapsiblePrimitive.ContentProps> = $props();
</script>

<!-- Opens and closes like Accordion: springs open, eases shut. Put the space above the content
     in its class (pt-2), not in a gap on the parent: a gap stays while the content folds, then
     vanishes when it's removed, and everything below jumps. -->
<CollapsiblePrimitive.Content
	bind:ref
	data-slot="collapsible-content"
	class="overflow-hidden data-open:animate-collapsible-down data-open:duration-500 data-open:ease-spring data-closed:animate-collapsible-up data-closed:duration-300 data-closed:ease-glass"
	{...restProps}
>
	<div class={cn('animate-in duration-500 ease-glass fade-in-0 slide-in-from-top-2', className)}>
		{@render children?.()}
	</div>
</CollapsiblePrimitive.Content>
