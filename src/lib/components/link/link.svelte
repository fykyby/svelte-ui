<script lang="ts">
	import { cn, type WithElementRef } from '#lib/utils.js';
	import type { HTMLAnchorAttributes } from 'svelte/elements';

	let {
		ref = $bindable(null),
		variant = 'default',
		target,
		rel,
		class: className,
		children,
		...restProps
	}: WithElementRef<HTMLAnchorAttributes, HTMLAnchorElement> & {
		/** `default`: accent color. `subtle`: text color, for links in dense text. */
		variant?: 'default' | 'subtle';
	} = $props();

	const variants = {
		default: 'font-medium text-primary-text decoration-primary/35 hover:decoration-primary',
		subtle: 'text-foreground decoration-foreground/25 hover:decoration-foreground'
	};
</script>

<!-- Always underlined, so links don't rely on color alone. The line is 1px at every size and
     weight: left on auto, bold or large text gets a heavy underline. New-tab links get a safe rel. -->
<a
	bind:this={ref}
	data-slot="link"
	{target}
	rel={rel ?? (target === '_blank' ? 'noopener noreferrer' : undefined)}
	class={cn(
		'rounded-[0.25em] underline decoration-1 underline-offset-[0.2em] focus-ring transition-[text-decoration-color] duration-200 ease-glass',
		variants[variant],
		className
	)}
	{...restProps}
>
	{@render children?.()}
</a>
