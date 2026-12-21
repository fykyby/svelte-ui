<script lang="ts">
	import type { Snippet } from 'svelte';
	import * as NavigationMenu from '#lib/components/navigation-menu/index.js';
	import { cn } from '#lib/utils.js';
	import { useHeader } from './context.svelte.js';
	import Place from './header-nav-place.svelte';
	import { useStrings } from '#lib/components/strings/context.js';

	let {
		label,
		class: className,
		children
	}: {
		/** Accessible name of the navigation. */
		label?: string;
		class?: string;
		/** NavLink and NavMenu parts. */
		children?: Snippet;
	} = $props();

	const strings = useStrings();

	const header = useHeader();
</script>

<!-- When the bar is at least 48rem wide the links sit in it, as a NavigationMenu: NavMenus open in
     its shared panel, 4px below the bar. Narrower, they move into a panel the MenuToggle opens, and
     NavMenus fold open in place. Based on the bar's own width, so it also works beside a sidebar.
     The small-screen panel scrolls when it's taller than the room under the bar (56px, plus the
     floating inset, the 4px gap and 12px at the bottom).
     self-stretch: the menu fills the bar's height, so its panel opens below the bar. -->
<NavigationMenu.Root
	aria-label={label ?? strings.mainNavigation}
	data-slot="header-nav"
	class={cn('hidden self-stretch @3xl/header:flex', className)}
>
	<NavigationMenu.List>
		<Place place="bar">{@render children?.()}</Place>
	</NavigationMenu.List>
</NavigationMenu.Root>

{#if header.menuOpen}
	<nav
		id={header.menuId}
		aria-label={label ?? strings.mainNavigation}
		data-slot="header-nav"
		data-mobile=""
		class="absolute inset-x-0 top-full mt-1 flex max-h-[calc(100svh-(--spacing(21)))] animate-in flex-col gap-0.5 overflow-y-auto rounded-panel glass-thick p-2 duration-500 ease-spring fade-in-0 slide-in-from-top-2 @3xl/header:hidden"
	>
		<Place place="panel">{@render children?.()}</Place>
	</nav>
{/if}
