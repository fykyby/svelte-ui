<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { HTMLAttributes } from 'svelte/elements';
	import { cn, type WithElementRef } from '#lib/utils.js';

	type Props = WithElementRef<Omit<HTMLAttributes<HTMLSpanElement>, 'children'>> & {
		/**
		 * Which icon shows. `true` shows `activeIcon`. `'dark'` follows the dark theme in CSS, so the
		 * right icon shows from the first frame, before any script runs (ThemeToggle uses it).
		 */
		active?: boolean | 'dark';
		/** Shown while inactive. */
		icon: Snippet;
		/** Shown while active. */
		activeIcon: Snippet;
	};

	let {
		ref = $bindable(null),
		active = false,
		icon,
		activeIcon,
		class: className,
		...restProps
	}: Props = $props();

	// One icon turns and shrinks away while the other grows in from the opposite turn. Both sit in
	// the same grid cell, so the swap never shifts the layout.
	const layer = 'col-start-1 row-start-1 flex transition-[scale,rotate] duration-500 ease-spring';
</script>

<!-- Two icons in one spot that turn into each other. Decorative: the button around it carries the
     label (and aria-expanded or aria-pressed where it fits). theme.css lets its icons keep
     animating through the theme cross-fade. -->
<span
	bind:this={ref}
	data-slot="icon-swap"
	data-active={String(active)}
	aria-hidden="true"
	class={cn('group/icon-swap grid place-items-center', className)}
	{...restProps}
>
	<span
		class={cn(
			layer,
			'scale-100 rotate-0',
			'group-data-[active=true]/icon-swap:scale-0 group-data-[active=true]/icon-swap:rotate-90',
			'dark:group-data-[active=dark]/icon-swap:scale-0 dark:group-data-[active=dark]/icon-swap:rotate-90'
		)}
	>
		{@render icon()}
	</span>
	<span
		class={cn(
			layer,
			'scale-0 -rotate-90',
			'group-data-[active=true]/icon-swap:scale-100 group-data-[active=true]/icon-swap:rotate-0',
			'dark:group-data-[active=dark]/icon-swap:scale-100 dark:group-data-[active=dark]/icon-swap:rotate-0'
		)}
	>
		{@render activeIcon()}
	</span>
</span>
