<script lang="ts">
	import type { HTMLAttributes } from 'svelte/elements';
	import { cn, type WithElementRef } from '#lib/utils.js';
	import { HeaderState, setHeader } from './context.svelte.js';

	const uid = $props.id();
	let {
		ref = $bindable(null),
		sticky = true,
		floating = false,
		barClass,
		class: className,
		children,
		...restProps
	}: WithElementRef<HTMLAttributes<HTMLElement>> & {
		/** Stay at the top while the page scrolls. */
		sticky?: boolean;
		/** A floating glass bar inset 12px from the window. Off (the default), it's docked to the top edge. */
		floating?: boolean;
		/** Classes for the bar, e.g. a different max width (`max-w-screen-2xl`). */
		barClass?: string;
	} = $props();

	const header = setHeader(new HeaderState(`header-${uid}`));
</script>

<svelte:window
	onkeydown={(e: KeyboardEvent) => {
		if (e.key === 'Escape') header.menuOpen = false;
	}}
/>

<!-- A glass bar: Brand, Nav, Actions, and a MenuToggle for small screens. Floating, the bar is
     the glass; docked, the whole header is, and the bar just holds the content at its max width. -->
<header
	bind:this={ref}
	data-slot="header"
	data-floating={floating}
	class={cn(
		'z-40',
		floating
			? // The 12px inset is padding, not an offset, so content below starts after the bar.
				// The transparent strip around the bar lets clicks through to the page under it.
				['pointer-events-none px-3 pt-3', sticky && 'sticky top-0']
			: ['border-b border-glass-edge glass glass-docked', sticky && 'sticky top-0'],
		className
	)}
	{...restProps}
>
	<div
		class={cn(
			'@container/header relative mx-auto flex h-14 max-w-(--container-max) items-center gap-2 pr-2 pl-6',
			floating && 'pointer-events-auto rounded-control glass',
			barClass
		)}
	>
		{@render children?.()}
	</div>
</header>
