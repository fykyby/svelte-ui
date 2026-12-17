<script lang="ts">
	import { cn, type WithElementRef } from '#lib/utils.js';
	import type { HTMLAttributes } from 'svelte/elements';

	type Size = 'lead' | 'body' | 'callout' | 'subhead' | 'footnote' | 'caption';

	let {
		ref = $bindable(null),
		as = 'p',
		size = 'body',
		muted = false,
		class: className,
		children,
		...restProps
	}: WithElementRef<HTMLAttributes<HTMLElement>> & {
		/** Element to render. */
		as?: 'p' | 'span' | 'div';
		/** Text style from the type scale. */
		size?: Size;
		/** Secondary text color. */
		muted?: boolean;
	} = $props();

	const sizes: Record<Size, string> = {
		lead: 'text-lead',
		body: 'text-body',
		callout: 'text-callout',
		subhead: 'text-subhead',
		footnote: 'text-footnote',
		caption: 'text-caption'
	};
</script>

<svelte:element
	this={as}
	bind:this={ref}
	data-slot="text"
	class={cn(sizes[size], muted && 'text-muted-foreground', className)}
	{...restProps}
>
	{@render children?.()}
</svelte:element>
