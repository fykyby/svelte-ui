<script lang="ts">
	import { untrack, type Snippet } from 'svelte';
	import * as NavigationMenu from '#lib/components/navigation-menu/index.js';
	import { cn } from '#lib/utils.js';
	import { useHeader } from './context.svelte.js';
	import Place from './header-nav-place.svelte';
	import { useStrings } from '#lib/components/strings/context.js';

	let {
		label,
		id,
		class: className,
		children
	}: {
		/** Accessible name of the navigation. */
		label?: string;
		/** Id of the navigation in the bar. */
		id?: string;
		class?: string;
		/** NavLink and NavMenu parts. */
		children?: Snippet;
	} = $props();

	const strings = useStrings();

	const header = useHeader();

	// The panel stays in the page after closing until its exit animation has played.
	let panel = $state<HTMLElement | null>(null);
	let mounted = $state(false);
	$effect(() => {
		if (header.menuOpen) {
			mounted = true;
			return;
		}
		const animations = untrack(() => panel)?.getAnimations() ?? [];
		let reopened = false;
		void Promise.allSettled(animations.map((a) => a.finished)).then(() => {
			if (!reopened) mounted = false;
		});
		return () => {
			reopened = true;
		};
	});
</script>

<!-- When the bar is at least 48rem wide the links sit in it, as a NavigationMenu: NavMenus open in
     its shared panel, 4px below the bar. Narrower, they move into a panel the MenuToggle opens, and
     NavMenus fold open in place. Based on the bar's own width, so it also works beside a sidebar.
     The small-screen panel looks and moves like a dropdown menu. It keeps 12px from the window's
     sides: its own margin under a docked bar, the bar's inset under a floating one. It
     scrolls when it's taller than the room under the bar (56px, plus the floating inset, the 4px
     gap and 12px at the bottom).
     self-stretch: the menu fills the bar's height, so its panel opens below the bar. -->
<NavigationMenu.Root
	{id}
	aria-label={label ?? strings.mainNavigation}
	data-slot="header-nav"
	class={cn('hidden self-stretch @3xl/header:flex', className)}
>
	<NavigationMenu.List>
		<Place place="bar">{@render children?.()}</Place>
	</NavigationMenu.List>
</NavigationMenu.Root>

{#if header.menuOpen || mounted}
	<nav
		bind:this={panel}
		id={header.menuId}
		aria-label={label ?? strings.mainNavigation}
		data-slot="header-nav"
		data-mobile=""
		data-state={header.menuOpen ? 'open' : 'closed'}
		inert={!header.menuOpen}
		class="absolute inset-x-3 top-full mt-1 flex max-h-[calc(100svh-(--spacing(21)))] popover-motion flex-col gap-0.5 overflow-y-auto rounded-panel glass-thick p-2 in-data-[floating=true]:inset-x-0 @3xl/header:hidden"
	>
		<Place place="panel">{@render children?.()}</Place>
	</nav>
{/if}
