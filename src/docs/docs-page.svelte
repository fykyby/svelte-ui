<script lang="ts">
	import type { Snippet } from 'svelte';
	import { Heading, Text } from '#lib';
	import type { PageHeading } from './api/headings.js';
	import OnThisPage from './on-this-page.svelte';

	let {
		title,
		description,
		headings,
		children
	}: {
		title: string;
		description: string;
		/** Listed under "On this page". */
		headings: PageHeading[];
		children: Snippet;
	} = $props();
</script>

<svelte:head>
	<title>{title} - fykyby/svelte-ui</title>
	<meta name="description" content={description} />
</svelte:head>

<!-- One column in the center of the window, not of the room beside the sidebar: the third track, as
     wide as the sidebar, balances it and holds the headings. In a narrower window the headings go,
     to make room for the content, well before the sidebar turns into a sheet. -->
<div
	class="grid grid-cols-[minmax(0,var(--docs-width))] justify-center docs:grid-cols-[minmax(0,1fr)_minmax(0,var(--docs-width))_var(--sidebar-width)_minmax(0,1fr)]"
>
	<div class="min-w-0 docs:col-start-2">
		<!-- Title and description, then the content 48px below. -->
		<div class="mb-12 px-2">
			<Heading.Root level={1}>{title}</Heading.Root>
			<Text.Root size="lead" muted class="mt-2">{description}</Text.Root>
		</div>
		{@render children()}
	</div>
	<OnThisPage {headings} class="w-40 justify-self-end max-docs:hidden" />
</div>
