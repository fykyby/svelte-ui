<script lang="ts">
	import { Avatar, Collapsible, DropdownMenu, Kbd, Sidebar } from '#lib';
	import HouseIcon from '@lucide/svelte/icons/house';
	import InboxIcon from '@lucide/svelte/icons/inbox';
	import CalendarIcon from '@lucide/svelte/icons/calendar';
	import SearchIcon from '@lucide/svelte/icons/search';
	import FolderIcon from '@lucide/svelte/icons/folder';
	import SettingsIcon from '@lucide/svelte/icons/settings';
	import ChevronsUpDownIcon from '@lucide/svelte/icons/chevrons-up-down';
	import ChevronRightIcon from '@lucide/svelte/icons/chevron-right';
	import UsersIcon from '@lucide/svelte/icons/users';
	import UserIcon from '@lucide/svelte/icons/user';
	import CreditCardIcon from '@lucide/svelte/icons/credit-card';
	import LogOutIcon from '@lucide/svelte/icons/log-out';
	import { MediaQuery } from 'svelte/reactivity';

	const main = [
		{ title: 'Home', icon: HouseIcon },
		{ title: 'Inbox', icon: InboxIcon, badge: 12 },
		{ title: 'Calendar', icon: CalendarIcon },
		{ title: 'Search', icon: SearchIcon }
	];
	const projects = ['Mobile app', 'Design system'];
	const websitePages = ['Pages', 'Deployments', 'Domains'];
	let websiteOpen = $state(true);
	let active = $state('Home');

	// Shared projects load from a server; skeleton rows stand in until they arrive.
	let shared = $state<string[] | null>(null);
	$effect(() => {
		const timer = setTimeout(() => (shared = ['Marketing site', 'Brand kit']), 2500);
		return () => clearTimeout(timer);
	});
	// The sidebar's mobile breakpoint: there it's a sheet with no room beside it, so the user menu
	// opens above its row instead.
	const mobile = new MediaQuery('max-width: 767px');
</script>

<!-- In an app, Provider wraps the whole layout and needs no height. Here it's boxed for the docs. -->
<Sidebar.Provider class="h-[38rem] min-h-0">
	<Sidebar.Root side="right" class="h-full">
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
						<!-- A row with its own sub-pages: the row folds them open. -->
						<Sidebar.MenuItem>
							<Collapsible.Root bind:open={websiteOpen}>
								<Collapsible.Trigger>
									{#snippet child({ props })}
										<Sidebar.MenuButton {...props} tooltip="Website" class="group/website">
											<FolderIcon />
											<span>Website</span>
											<ChevronRightIcon
												class="ml-auto transition-transform duration-500 ease-glass group-data-[state=open]/website:rotate-90"
											/>
										</Sidebar.MenuButton>
									{/snippet}
								</Collapsible.Trigger>
								<Collapsible.Content>
									<Sidebar.MenuSub>
										{#each websitePages as page (page)}
											<Sidebar.MenuSubItem>
												<Sidebar.MenuSubButton
													isActive={active === page}
													onclick={() => (active = page)}
												>
													<span>{page}</span>
												</Sidebar.MenuSubButton>
											</Sidebar.MenuSubItem>
										{/each}
									</Sidebar.MenuSub>
								</Collapsible.Content>
							</Collapsible.Root>
						</Sidebar.MenuItem>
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
			<Sidebar.Group>
				<Sidebar.GroupLabel>Shared with you</Sidebar.GroupLabel>
				<span role="status" class="sr-only">{shared ? '' : 'Loading shared projects'}</span>
				<Sidebar.Menu>
					{#if shared}
						{#each shared as project (project)}
							<Sidebar.MenuItem>
								<Sidebar.MenuButton
									isActive={active === project}
									tooltip={project}
									onclick={() => (active = project)}
								>
									<UsersIcon />
									<span>{project}</span>
								</Sidebar.MenuButton>
							</Sidebar.MenuItem>
						{/each}
					{:else}
						{#each { length: 2 }, i (i)}
							<Sidebar.MenuItem><Sidebar.MenuSkeleton icon /></Sidebar.MenuItem>
						{/each}
					{/if}
				</Sidebar.Menu>
			</Sidebar.Group>
		</Sidebar.Content>

		<Sidebar.Footer>
			<Sidebar.Menu>
				<!-- A user menu: the row is the trigger. It opens beside the sidebar, toward the page. -->
				<Sidebar.MenuItem>
					<DropdownMenu.Root>
						<DropdownMenu.Trigger>
							{#snippet child({ props })}
								<Sidebar.MenuButton {...props} size="lg" tooltip="Ada Lovelace">
									<Avatar.Root size="sm"><Avatar.Fallback>AL</Avatar.Fallback></Avatar.Root>
									<span>Ada Lovelace</span>
									<ChevronsUpDownIcon class="ml-auto" />
								</Sidebar.MenuButton>
							{/snippet}
						</DropdownMenu.Trigger>
						<!-- Beside the row on desktop; above it on mobile, as wide as the row. -->
						<DropdownMenu.Content
							side={mobile.current ? 'top' : 'left'}
							align={mobile.current ? 'start' : 'end'}
							class={mobile.current ? 'w-(--bits-dropdown-menu-anchor-width)' : 'w-56'}
						>
							<DropdownMenu.Label>ada@example.com</DropdownMenu.Label>
							<DropdownMenu.Separator />
							<DropdownMenu.Item><UserIcon /> Account</DropdownMenu.Item>
							<DropdownMenu.Item><CreditCardIcon /> Billing</DropdownMenu.Item>
							<DropdownMenu.Item><SettingsIcon /> Settings</DropdownMenu.Item>
							<DropdownMenu.Separator />
							<DropdownMenu.Item variant="destructive"><LogOutIcon /> Log out</DropdownMenu.Item>
						</DropdownMenu.Content>
					</DropdownMenu.Root>
				</Sidebar.MenuItem>
			</Sidebar.Menu>
		</Sidebar.Footer>
	</Sidebar.Root>

	<!-- The trigger is chrome too: 12px from the panel and from the top, on the sidebar's side.
	     On mobile the sidebar is a sheet, so the 12px comes from the inset itself. -->
	<Sidebar.Inset class="flex-row items-center justify-end gap-2 self-start p-3 md:pr-0">
		<span class="flex items-center gap-1 text-footnote text-muted-foreground">
			<Kbd.Root>Ctrl</Kbd.Root><Kbd.Root>B</Kbd.Root>
		</span>
		<Sidebar.Trigger />
	</Sidebar.Inset>
</Sidebar.Provider>
