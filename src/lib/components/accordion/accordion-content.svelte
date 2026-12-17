<script lang="ts">
	import { Accordion as AccordionPrimitive } from 'bits-ui';
	import { cn, type WithoutChild } from '#lib/utils.js';

	let {
		ref = $bindable(null),
		class: className,
		children,
		...restProps
	}: WithoutChild<AccordionPrimitive.ContentProps> = $props();
</script>

<AccordionPrimitive.Content
	bind:ref
	data-slot="accordion-content"
	class="overflow-hidden text-subhead data-open:animate-accordion-down data-open:duration-500 data-open:ease-spring data-closed:animate-accordion-up data-closed:duration-300 data-closed:ease-glass"
	{...restProps}
>
	<div
		class={cn(
			'animate-in pb-5 leading-relaxed text-muted-foreground duration-500 ease-glass fade-in-0 slide-in-from-top-2 [&_a]:underline [&_a]:underline-offset-3 [&_a]:hover:text-foreground [&_p:not(:last-child)]:mb-4',
			className
		)}
	>
		{@render children?.()}
	</div>
</AccordionPrimitive.Content>
