<script lang="ts">
	import { NavigationMenu } from '#lib';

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

<!-- On its own, for wide screens. In a site header, use Header.NavMenu instead. Tall here so the menus fit. -->
<div class="flex h-80 w-full items-start justify-center">
	<NavigationMenu.Root>
		<NavigationMenu.List>
			<NavigationMenu.Item>
				<NavigationMenu.Trigger>Products</NavigationMenu.Trigger>
				<NavigationMenu.Content class="grid w-80 gap-0.5">
					{#each products as p (p.title)}
						<NavigationMenu.Link href="#navigation-menu" description={p.description}>
							{p.title}
						</NavigationMenu.Link>
					{/each}
				</NavigationMenu.Content>
			</NavigationMenu.Item>
			<NavigationMenu.Item>
				<NavigationMenu.Trigger>Resources</NavigationMenu.Trigger>
				<NavigationMenu.Content class="grid w-64 gap-0.5">
					{#each resources as r (r.title)}
						<NavigationMenu.Link href="#navigation-menu" description={r.description}>
							{r.title}
						</NavigationMenu.Link>
					{/each}
				</NavigationMenu.Content>
			</NavigationMenu.Item>
			<NavigationMenu.Item>
				<NavigationMenu.Link href="#navigation-menu" variant="top">Pricing</NavigationMenu.Link>
			</NavigationMenu.Item>
		</NavigationMenu.List>
	</NavigationMenu.Root>
</div>
