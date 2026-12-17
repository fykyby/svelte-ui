<script lang="ts">
	import { Avatar, Kbd, Sidebar } from '#lib';
	import HouseIcon from '@lucide/svelte/icons/house';
	import InboxIcon from '@lucide/svelte/icons/inbox';
	import CalendarIcon from '@lucide/svelte/icons/calendar';
	import SearchIcon from '@lucide/svelte/icons/search';
	import FolderIcon from '@lucide/svelte/icons/folder';
	import SettingsIcon from '@lucide/svelte/icons/settings';

	const main = [
		{ title: 'Home', icon: HouseIcon },
		{ title: 'Inbox', icon: InboxIcon, badge: 12 },
		{ title: 'Calendar', icon: CalendarIcon },
		{ title: 'Search', icon: SearchIcon }
	];
	const projects = ['Website', 'Mobile app', 'Design system'];
	let active = $state('Home');
</script>

<!-- In an app, Provider wraps the whole layout and needs no height. Here it's boxed for the docs. -->
<Sidebar.Provider class="h-[38rem] min-h-0">
	<Sidebar.Root class="h-full">
		<Sidebar.Header>
			<Sidebar.Menu>
				<Sidebar.MenuItem>
					<Sidebar.MenuButton size="lg" class="hover:bg-transparent">
						<span
							class="flex size-7 shrink-0 items-center justify-center rounded-check bg-primary text-caption font-semibold text-primary-foreground"
							data-slot="logo"
						>
							A
						</span>
						<span class="text-headline">Acme</span>
					</Sidebar.MenuButton>
				</Sidebar.MenuItem>
			</Sidebar.Menu>
			<Sidebar.Input placeholder="Search" />
		</Sidebar.Header>

		<Sidebar.Content>
			<Sidebar.Group>
				<Sidebar.GroupLabel>Workspace</Sidebar.GroupLabel>
				<Sidebar.Menu>
					{#each main as item (item.title)}
						<Sidebar.MenuItem>
							<Sidebar.MenuButton
								isActive={active === item.title}
								tooltip={item.title}
								onclick={() => (active = item.title)}
							>
								<item.icon />
								<span>{item.title}</span>
								{#if item.badge}<Sidebar.MenuBadge>{item.badge}</Sidebar.MenuBadge>{/if}
							</Sidebar.MenuButton>
						</Sidebar.MenuItem>
					{/each}
				</Sidebar.Menu>
			</Sidebar.Group>
			<!-- collapsible: the label folds what's in GroupContent. -->
			<Sidebar.Group collapsible>
				<Sidebar.GroupLabel>Projects</Sidebar.GroupLabel>
				<Sidebar.GroupContent>
					<Sidebar.Menu>
						{#each projects as project (project)}
							<Sidebar.MenuItem>
								<Sidebar.MenuButton
									isActive={active === project}
									tooltip={project}
									onclick={() => (active = project)}
								>
									<FolderIcon />
									<span>{project}</span>
								</Sidebar.MenuButton>
							</Sidebar.MenuItem>
						{/each}
					</Sidebar.Menu>
				</Sidebar.GroupContent>
			</Sidebar.Group>
		</Sidebar.Content>

		<Sidebar.Footer>
			<Sidebar.Menu>
				<Sidebar.MenuItem>
					<Sidebar.MenuButton tooltip="Settings">
						<SettingsIcon />
						<span>Settings</span>
					</Sidebar.MenuButton>
				</Sidebar.MenuItem>
				<Sidebar.MenuItem>
					<Sidebar.MenuButton size="lg" tooltip="Ada Lovelace">
						<Avatar.Root size="sm"><Avatar.Fallback>AL</Avatar.Fallback></Avatar.Root>
						<span>Ada Lovelace</span>
					</Sidebar.MenuButton>
				</Sidebar.MenuItem>
			</Sidebar.Menu>
		</Sidebar.Footer>
	</Sidebar.Root>

	<!-- The trigger is chrome too: 12px from the panel and from the top, like the panel from the box. -->
	<Sidebar.Inset class="flex-row items-center gap-2 self-start py-3 pr-3">
		<Sidebar.Trigger />
		<span class="flex items-center gap-1 text-footnote text-muted-foreground">
			<Kbd.Root>Ctrl</Kbd.Root><Kbd.Root>B</Kbd.Root>
		</span>
	</Sidebar.Inset>
</Sidebar.Provider>
