<script lang="ts">
	import { apiHeadings } from '../../../../docs/api/headings.js';
	import ApiReference from '../../../../docs/api-reference.svelte';
	import ComponentPreview from '../../../../docs/component-preview.svelte';
	import DocsPage from '../../../../docs/docs-page.svelte';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();

	const headings = $derived([{ id: data.entry.slug, title: 'Example' }, ...apiHeadings(data.api)]);
</script>

<!-- Keyed, so the preview starts fresh on every page. -->
{#key data.entry.slug}
	<DocsPage title={data.entry.title} description={data.entry.description} {headings}>
		<ComponentPreview id={data.entry.slug} demos={data.demos} bleed={data.entry.bleed} />
		<ApiReference api={data.api} class="mt-20" />
	</DocsPage>
{/key}
