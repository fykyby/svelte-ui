<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { HTMLAnchorAttributes } from 'svelte/elements';
	import { cn, type WithElementRef } from '#lib/utils.js';

	let {
		ref = $bindable(null),
		class: className,
		child,
		children,
		...restProps
	}: WithElementRef<HTMLAnchorAttributes, HTMLAnchorElement> & {
		/** Render your own element (e.g. a router link); spread `props` onto it. */
		child?: Snippet<[{ props: Record<string, unknown> }]>;
	} = $props();

	// Underlined like Link's subtle variant: links never rely on color alone.
	const linkProps = $derived({
		'data-slot': 'breadcrumb-link',
		class: cn(
			'rounded-[0.25em] underline decoration-foreground/25 underline-offset-[0.2em] focus-ring transition-[color,text-decoration-color] duration-200 ease-glass hover:text-foreground hover:decoration-foreground',
			className
		),
		...restProps
	});
</script>

{#if child}
	{@render child({ props: linkProps })}
{:else}
	<a bind:this={ref} {...linkProps}>{@render children?.()}</a>
{/if}
