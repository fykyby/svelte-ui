<script lang="ts">
	import { resolve } from '$app/paths';
	import { Button, CodeBlock, Features, Hero, type Feature } from '#lib';
	import ArrowRightIcon from '@lucide/svelte/icons/arrow-right';
	import BlocksIcon from '@lucide/svelte/icons/blocks';
	import BookOpenIcon from '@lucide/svelte/icons/book-open';
	import PaletteIcon from '@lucide/svelte/icons/palette';
	import PanelsTopLeftIcon from '@lucide/svelte/icons/panels-top-left';
	import { name } from '../../package.json';
	import { parts } from '../docs/registry.js';
	import SiteHeader from '../docs/site-header.svelte';

	const description =
		'A Svelte 5 UI kit for apps and websites in a calm, minimal style. Components and full-width page sections, all built on one set of design tokens.';

	const icons = { components: BlocksIcon, sections: PanelsTopLeftIcon };
	// Each card opens the first page of its part.
	const features: Feature[] = $derived([
		{
			icon: BookOpenIcon,
			title: 'Guides',
			description: 'Setup, customization, forms and the conventions every component follows.',
			href: resolve('/docs/getting-started')
		},
		{
			icon: PaletteIcon,
			title: 'Foundations',
			description: 'The design tokens: color, type, spacing, radius, surfaces and motion.',
			href: resolve('/docs/foundations')
		},
		...parts.map((part) => ({
			icon: icons[part.id],
			title: `${part.entries.length} ${part.title.toLowerCase()}`,
			description: part.description,
			href: resolve('/docs/[part]/[slug]', { part: part.id, slug: part.entries[0].slug })
		}))
	]);
</script>

<svelte:head>
	<title>fykyby/svelte-ui: a Svelte 5 UI kit</title>
	<meta name="description" content={description} />
</svelte:head>

<SiteHeader />
<main>
	<Hero.Root title="A UI kit for apps and websites" {description}>
		{#snippet actions()}
			<Button.Root size="lg" href={resolve('/docs/getting-started')}>
				Get started <ArrowRightIcon data-icon="inline-end" />
			</Button.Root>
			<Button.Root
				size="lg"
				variant="outline"
				href={resolve('/docs/[part]/[slug]', {
					part: parts[0].id,
					slug: parts[0].entries[0].slug
				})}
			>
				Browse components
			</Button.Root>
		{/snippet}
		{#snippet media()}
			<CodeBlock.Root
				title="Install"
				code="npm install {name}"
				class="mx-auto max-w-(--reading-width)"
			/>
		{/snippet}
	</Hero.Root>
	<Features.Root card columns={4} {features} linkLabel="Open" />
</main>
