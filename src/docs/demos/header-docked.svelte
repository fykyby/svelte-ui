<script lang="ts">
	import { Button, Header, ThemeToggle } from '#lib';
	import BoxesIcon from '@lucide/svelte/icons/boxes';

	const products = [
		{ title: 'Analytics', description: 'See how people use your app.' },
		{ title: 'Automations', description: 'Run tasks when things change.' },
		{ title: 'Reports', description: 'Share numbers with your team.' }
	];
	const resources = [
		{ title: 'Docs', description: 'Guides and API reference.' },
		{ title: 'Blog', description: 'News and product updates.' }
	];
</script>

<!-- sticky={false} here so it stays in the preview. In a site, leave it on. Tall so the menus fit. -->
<div class="h-80">
	<Header.Root floating={false} sticky={false}>
		<Header.Brand href="#header-docked">
			<BoxesIcon />
			Acme
		</Header.Brand>
		<!-- Menus open below the bar on wide screens and fold open in the menu panel on small ones. -->
		<Header.Nav>
			<Header.NavMenu label="Products" class="w-80">
				{#each products as p (p.title)}
					<Header.NavMenuLink href="#header-docked" description={p.description}>
						{p.title}
					</Header.NavMenuLink>
				{/each}
			</Header.NavMenu>
			<Header.NavMenu label="Resources" class="w-64">
				{#each resources as r (r.title)}
					<Header.NavMenuLink href="#header-docked" description={r.description}>
						{r.title}
					</Header.NavMenuLink>
				{/each}
			</Header.NavMenu>
			<Header.NavLink href="#header-docked">Pricing</Header.NavLink>
		</Header.Nav>
		<Header.Actions>
			<ThemeToggle.Root />
			<Button.Root variant="ghost" class="hidden @xl/header:inline-flex">Log in</Button.Root>
			<Button.Root>Get started</Button.Root>
		</Header.Actions>
		<Header.MenuToggle />
	</Header.Root>
</div>
