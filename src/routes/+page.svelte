<script lang="ts">
	import { Badge, Header, Heading, Separator, Sidebar, Text, ThemeToggle } from '#lib';
	import PaletteIcon from '@lucide/svelte/icons/palette';
	import BlocksIcon from '@lucide/svelte/icons/blocks';
	import PanelsTopLeftIcon from '@lucide/svelte/icons/panels-top-left';
	import { entryCount, parts } from '../docs/registry.js';
	// The header shows the package's version, so it changes with each release.
	import { version } from '../../package.json';
	import Foundations from '../docs/foundations.svelte';
	import ComponentPreview from '../docs/component-preview.svelte';

	// Only the three sections get icons, so they stand apart from the links.
	const partIcons = {
		foundations: PaletteIcon,
		components: BlocksIcon,
		sections: PanelsTopLeftIcon
	} as const;

	const foundations = [
		{ slug: 'colors', title: 'Color' },
		{ slug: 'glass', title: 'Glass' },
		{ slug: 'motion', title: 'Motion' },
		{ slug: 'radius', title: 'Radius' },
		{ slug: 'shadows', title: 'Shadows' },
		{ slug: 'spacing', title: 'Spacing' },
		{ slug: 'typography', title: 'Typography' }
	];

	// Sidebar search. Foundations is shaped like a part (one untitled group), so every section
	// renders the same way.
	let query = $state('');
	const sections = $derived.by(() => {
		const q = query.trim().toLowerCase();
		const all = [
			{
				id: 'foundations',
				title: 'Foundations',
				groups: [{ id: 'foundations-all', title: '', entries: foundations }]
			},
			...parts
		];
		if (!q) return all;
		return all
			.map((s) => ({
				...s,
				groups: s.groups
					.map((g) => ({
						...g,
						entries: g.entries.filter((e) => e.title.toLowerCase().includes(q))
					}))
					.filter((g) => g.entries.length)
			}))
			.filter((s) => s.groups.length);
	});

	// Scroll spy: highlight the sidebar link of the section at the top of the window.
	const slugs = [
		...foundations.map((f) => f.slug),
		...parts.flatMap((p) => p.groups.flatMap((g) => g.entries.map((e) => e.slug)))
	];
	let current = $state('');
	let sidebarOpen = $state(true);
	$effect(() => {
		let frame = 0;
		const update = () => {
			frame = 0;
			let found = '';
			for (const slug of slugs) {
				const el = document.getElementById(slug);
				if (el && el.getBoundingClientRect().top <= 120) found = slug;
			}
			current = found;
		};
		const onscroll = () => (frame ||= requestAnimationFrame(update));
		update();
		window.addEventListener('scroll', onscroll, { passive: true });
		return () => {
			window.removeEventListener('scroll', onscroll);
			cancelAnimationFrame(frame);
		};
	});

	// Keep the highlighted link visible in the sidebar's own scroll area.
	$effect(() => {
		if (!current) return;
		const link = document.querySelector(`[data-slot=sidebar] a[href="#${current}"]`);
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
<!-- shortcut off: Ctrl+B is left to the Sidebar demo below. -->
<!-- Docked chrome: the header spans the window, and the sidebar sits on the window's left edge
     under it. The header's trigger sits 8px in, like the sidebar's rows below it. -->
<Sidebar.Provider bind:open={sidebarOpen} class="block" shortcut={false}>
	<Header.Root barClass="max-w-none pl-2">
		<Sidebar.Trigger />
		<Header.Brand href="#top">
			svelte-ui
			<Badge.Root variant="secondary">v{version}</Badge.Root>
		</Header.Brand>
		<Header.Actions>
			<ThemeToggle.Root />
		</Header.Actions>
	</Header.Root>

	<div class="flex">
		<!-- Starts where the header ends: its 56px bar plus the 1px edge line under it. -->
		<Sidebar.Root
			collapsible="offcanvas"
			label="Documentation"
			class="top-[calc(--spacing(14)+1px)] h-[calc(100svh-(--spacing(14)+1px))]"
		>
			<Sidebar.Header>
				<Sidebar.Input bind:value={query} placeholder="Search" />
			</Sidebar.Header>
			<!-- Foundations, Components and Sections fold, each listed A–Z. While searching, nothing
			     folds: every match shows. -->
			<Sidebar.Content>
				{#each sections as section (section.id)}
					{@const Icon = partIcons[section.id as keyof typeof partIcons]}
					<Sidebar.Group collapsible={!query}>
						<Sidebar.GroupLabel size="lg"><Icon />{section.title}</Sidebar.GroupLabel>
						<Sidebar.GroupContent nested>
							{#each section.groups as group (group.id)}
								<Sidebar.Group>
									{#if group.title}<Sidebar.GroupLabel>{group.title}</Sidebar.GroupLabel>{/if}
									<Sidebar.Menu>
										{#each group.entries as item (item.slug)}
											<Sidebar.MenuItem>
												<Sidebar.MenuButton href="#{item.slug}" isActive={current === item.slug}>
													{item.title}
												</Sidebar.MenuButton>
											</Sidebar.MenuItem>
										{/each}
									</Sidebar.Menu>
								</Sidebar.Group>
							{/each}
						</Sidebar.GroupContent>
					</Sidebar.Group>
				{:else}
					<Text.Root size="subhead" muted class="px-3 py-2">
						No results for “{query.trim()}”
					</Text.Root>
				{/each}
			</Sidebar.Content>
		</Sidebar.Root>

		<!-- Content keeps 48px from the docked sidebar and from the window's edges, and stops at the
		     wide-layout width (--container-max), centered in the room left. On phones, where the
		     sidebar is a sheet, 12px from the edges. -->
		<Sidebar.Inset class="px-3 py-24 md:px-12">
			<div class="mx-auto w-full max-w-(--container-max)">
				<!-- Vertical rhythm: 96px + a separator between top-level sections (and 96px above the first
			     and below the last), 48px from a section's
			     heading to its content, 80px between blocks inside a section. -->
				<!-- Text on the page is inset 8px (px-2) from the content edges, where cards sit: text lines
			     up with the header bar's contents, surfaces with its edges. -->
				<div class="max-w-2xl px-2">
					<Heading.Root level={1} size="display">Component library</Heading.Root>
					<Text.Root size="lead" muted class="mt-5">
						A Svelte 5 UI kit for apps <em>and</em> websites, built on shadcn-svelte. {entryCount} live
						examples, each with copy-pasteable code.
					</Text.Root>
				</div>

				<Separator.Root class="my-24" />
				<section id="foundations" class="scroll-mt-24">
					<Heading.Root level={2} class="px-2">Foundations</Heading.Root>
					<Text.Root size="lead" muted class="mt-2 mb-12 px-2">
						Design tokens shared by every component.
					</Text.Root>
					<Foundations />
				</section>

				{#each parts as part (part.id)}
					<Separator.Root class="my-24" />
					<section id={part.id} class="scroll-mt-24">
						<Heading.Root level={2} class="px-2">{part.title}</Heading.Root>
						<Text.Root size="lead" muted class="mt-2 mb-12 px-2">{part.description}</Text.Root>
						<div class="grid grid-cols-1 gap-24">
							{#each part.groups as group (group.id)}
								<div id={group.id} class="grid scroll-mt-24 grid-cols-1 gap-20">
									{#if group.title}
										<Heading.Root
											level={3}
											class="-mb-8 px-2 text-subhead font-semibold tracking-wide text-muted-foreground uppercase"
										>
											{group.title}
										</Heading.Root>
									{/if}
									{#each group.entries as entry (entry.slug)}
										<ComponentPreview {entry} />
									{/each}
								</div>
							{/each}
						</div>
					</section>
				{/each}
			</div>
		</Sidebar.Inset>
	</div>
</Sidebar.Provider>
