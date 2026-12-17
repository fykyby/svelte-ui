<script lang="ts">
	import { Button, Header, ThemeToggle } from '#lib';
	import BoxesIcon from '@lucide/svelte/icons/boxes';

	const links = ['Product', 'Pricing', 'Docs', 'Blog'];
	let active = $state('Product');
</script>

<!-- sticky={false} here so it stays in the preview. In a site, leave it on. -->
<div class="h-64">
	<Header.Root floating={false} sticky={false}>
		<Header.Brand href="#header">
			<BoxesIcon />
			Acme
		</Header.Brand>
		<Header.Nav>
			{#each links as link (link)}
				<Header.NavLink
					href="#header"
					active={active === link}
					onclick={(e: MouseEvent) => {
						e.preventDefault();
						active = link;
					}}
				>
					{link}
				</Header.NavLink>
			{/each}
		</Header.Nav>
		<Header.Actions>
			<ThemeToggle.Root />
			<Button.Root variant="ghost" class="hidden @xl/header:inline-flex">Log in</Button.Root>
			<Button.Root>Get started</Button.Root>
		</Header.Actions>
		<Header.MenuToggle />
	</Header.Root>
</div>
