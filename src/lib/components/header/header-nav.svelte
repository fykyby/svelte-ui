<script lang="ts">
	import type { HTMLAttributes } from 'svelte/elements';
	import { cn } from '#lib/utils.js';
	import { useHeader } from './context.svelte.js';

	let {
		label = 'Main',
		class: className,
		children,
		...restProps
	}: HTMLAttributes<HTMLElement> & {
		/** Accessible name of the navigation. */
		label?: string;
	} = $props();

	const header = useHeader();
</script>

<!-- When the bar is at least 48rem wide the links sit in it; narrower, they move into a panel the
     MenuToggle opens. Based on the bar's own width, so it also works beside a sidebar. -->
<nav
	aria-label={label}
	data-slot="header-nav"
	class={cn('hidden items-center gap-1 @3xl/header:flex', className)}
	{...restProps}
>
	{@render children?.()}
</nav>

{#if header.menuOpen}
	<nav
		id={header.menuId}
		aria-label={label}
		data-slot="header-nav"
		data-mobile=""
		class="group/header-nav absolute inset-x-0 top-full mt-2 flex animate-in flex-col gap-0.5 rounded-panel glass-thick p-1.5 duration-500 ease-spring fade-in-0 slide-in-from-top-2 @3xl/header:hidden"
	>
		{@render children?.()}
	</nav>
{/if}
