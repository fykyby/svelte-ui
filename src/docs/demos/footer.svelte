<script lang="ts">
	import { Button, Footer, ThemeToggle } from '#lib';
	import BoxesIcon from '@lucide/svelte/icons/boxes';
	import MailIcon from '@lucide/svelte/icons/mail';

	const columns = [
		{
			title: 'Product',
			links: [
				{ label: 'Features', href: '#footer' },
				{ label: 'Pricing', href: '#footer' },
				{ label: 'Changelog', href: '#footer' }
			]
		},
		{
			title: 'Company',
			links: [
				{ label: 'About', href: '#footer' },
				{ label: 'Careers', href: '#footer' }
			]
		},
		{
			title: 'Legal',
			links: [
				{ label: 'Privacy', href: '#footer' },
				{ label: 'Terms', href: '#footer' }
			]
		}
	];
</script>

<Footer.Root {columns} copyright="© 2026 Acme, Inc.">
	{#snippet brand()}
		<span class="flex items-center gap-2.5 text-headline text-foreground">
			<BoxesIcon class="size-5" /> Acme
		</span>
		<p>Tools for teams that ship.</p>
	{/snippet}
	{#snippet actions()}
		<Button.Root variant="ghost" size="icon" href="#footer" aria-label="Contact us">
			<MailIcon />
		</Button.Root>
		<ThemeToggle.Root />
	{/snippet}
</Footer.Root>
