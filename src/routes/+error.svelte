<script lang="ts">
	import { page } from '$app/state';
	import { resolve } from '$app/paths';
	import { Button, Hero } from '#lib';
	import SiteHeader from '../docs/site-header.svelte';
</script>

<svelte:head>
	<title>{page.status} - fykyby/svelte-ui</title>
</svelte:head>

<SiteHeader />
<main>
	<Hero.Root
		title={page.status === 404 ? 'Page not found' : 'Something went wrong'}
		description={page.status === 404
			? 'This page doesn’t exist, or it has moved.'
			: page.error?.message}
	>
		{#snippet actions()}
			<Button.Root size="lg" href={resolve('/')}>Go to the start page</Button.Root>
		{/snippet}
	</Hero.Root>
</main>
