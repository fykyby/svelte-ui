<script lang="ts">
	import { resolve } from '$app/paths';
	import { page } from '$app/state';
	import { Sidebar, Text } from '#lib';
	import BlocksIcon from '@lucide/svelte/icons/blocks';
	import BookOpenIcon from '@lucide/svelte/icons/book-open';
	import PaletteIcon from '@lucide/svelte/icons/palette';
	import PanelsTopLeftIcon from '@lucide/svelte/icons/panels-top-left';
	import { nav, type NavItem } from '../../docs/nav.js';
	import { scrollSpy } from '../../docs/scroll-spy.svelte.js';
	import SiteHeader from '../../docs/site-header.svelte';
	import type { LayoutProps } from './$types';

	let { children }: LayoutProps = $props();

	// Only the top-level sections get icons, so they stand apart from the links.
	const icons: Record<string, typeof BlocksIcon> = {
		guides: BookOpenIcon,
		foundations: PaletteIcon,
		components: BlocksIcon,
		sections: PanelsTopLeftIcon
	};

	let query = $state('');
	const sections = $derived.by(() => {
		const q = query.trim().toLowerCase();
		if (!q) return nav;
		return nav
			.map((section) => ({
				...section,
				items: section.items.filter((item) => item.title.toLowerCase().includes(q))
			}))
			.filter((section) => section.items.length);
	});

	// Foundations is one long page: highlight the link of the block at the top of the window.
	const spy = scrollSpy(() =>
		nav
			.flatMap((section) => section.items)
			.filter((item) => item.hash && page.url.pathname.endsWith(item.path))
			.map((item) => item.hash!)
	);

	// resolve() is typed for one route at a time, not a union of them.
	const href = ({ path, hash }: NavItem) =>
		resolve(path as '/docs/foundations') + (hash ? `#${hash}` : '');
	const isCurrent = (item: NavItem) =>
		page.url.pathname.endsWith(item.path) && (!item.hash || item.hash === spy.current);

	// Keep the highlighted link visible in the sidebar's own scroll area.
	$effect(() => {
		void [page.url.pathname, spy.current];
		const link = document.querySelector('[data-docs-nav] a[aria-current=page]');
		const box = link?.closest('[data-slot=sidebar-content]');
		if (!link || !box) return;
		const l = link.getBoundingClientRect();
		const b = box.getBoundingClientRect();
		const margin = 48;
		if (l.top < b.top + margin) box.scrollBy({ top: l.top - b.top - margin, behavior: 'smooth' });
		else if (l.bottom > b.bottom - margin)
			box.scrollBy({ top: l.bottom - b.bottom + margin, behavior: 'smooth' });
	});
</script>

<!-- The docs use the kit's own Header and Sidebar. -->
<!-- shortcut off: Ctrl+B is left to the Sidebar demo. -->
<!-- Docked chrome: the header spans the window, and the sidebar sits on the window's left edge
     under it. It always shows on wide screens; on phones, the header's trigger opens it as a sheet.
     The brand lines up with the sidebar's icons. -->
<Sidebar.Provider class="block" shortcut={false}>
	<SiteHeader barClass="max-w-none px-2" brandClass="md:ml-3">
		{#snippet start()}<Sidebar.Trigger class="md:hidden" />{/snippet}
	</SiteHeader>

	<div class="flex">
		<!-- Starts where the header ends: its 56px bar plus the 1px edge line under it. -->
		<Sidebar.Root
			collapsible="offcanvas"
			label="Documentation"
			data-docs-nav
			class="top-[calc(--spacing(14)+1px)] h-[calc(100svh-(--spacing(14)+1px))]"
		>
			<Sidebar.Header>
				<Sidebar.Input bind:value={query} placeholder="Search" />
			</Sidebar.Header>
			<!-- Every section folds. While searching, nothing does: every match shows. -->
			<Sidebar.Content>
				{#each sections as section (section.id)}
					{@const Icon = icons[section.id]}
					<Sidebar.Group collapsible={!query}>
						<Sidebar.GroupLabel size="lg"><Icon />{section.title}</Sidebar.GroupLabel>
						<Sidebar.GroupContent nested>
							<Sidebar.Menu>
								{#each section.items as item (item.path + item.hash)}
									<Sidebar.MenuItem>
										<Sidebar.MenuButton href={href(item)} isActive={isCurrent(item)}>
											{item.title}
										</Sidebar.MenuButton>
									</Sidebar.MenuItem>
								{/each}
							</Sidebar.Menu>
						</Sidebar.GroupContent>
					</Sidebar.Group>
				{:else}
					<Text.Root size="subhead" muted class="px-3 py-2">
						No results for “{query.trim()}”
					</Text.Root>
				{/each}
			</Sidebar.Content>
		</Sidebar.Root>

		<!-- Content keeps 48px from the docked sidebar and from the window's edges. On phones, where the
		     sidebar is a sheet, 12px from the edges. DocsPage sets its width. -->
		<!-- Text on the page is inset 8px (px-2) from the content edges, where cards sit: text lines
		     up with the header bar's contents, surfaces with its edges. -->
		<Sidebar.Inset class="px-3 py-24 md:px-12">
			{@render children()}
		</Sidebar.Inset>
	</div>
</Sidebar.Provider>
