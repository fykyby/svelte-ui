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
		if (e.key !== 'Escape' || !header.menuOpen) return;
		// Closing removes the panel, so hand its focus back to the button that opened it.
		const inPanel = document.getElementById(header.menuId)?.contains(document.activeElement);
		header.menuOpen = false;
		if (inPanel) ref?.querySelector<HTMLElement>('[data-slot=header-menu-toggle]')?.focus();
	}}
	onpointerdown={(e: PointerEvent) => {
		if (header.menuOpen && !ref?.contains(e.target as Node)) header.menuOpen = false;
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
			'@container/header relative flex h-14 items-center gap-2',
			floating
				? 'pointer-events-auto mx-auto max-w-(--container-max) rounded-control glass pr-2 pl-6'
				: // The same column as Section, so the brand and the last button line up with the page's
					// content. On phones the last button is the menu icon, which has its own space around it.
					'page-container max-md:pr-2',
			barClass
		)}
	>
		{@render children?.()}
	</div>
</header>
