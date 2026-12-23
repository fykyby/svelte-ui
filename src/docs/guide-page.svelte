<script lang="ts">
	import { CodeBlock, Prose } from '#lib';
	import ApiReference from './api-reference.svelte';
	import DocsPage from './docs-page.svelte';
	import type { loadGuide } from './guides/load.js';

	let { guide, blocks, headings, api }: ReturnType<typeof loadGuide> = $props();
</script>

<DocsPage title={guide.title} description={guide.description} {headings}>
	<Prose.Root class="max-w-none px-2">
		{#each blocks as block, i (i)}
			{#if 'code' in block}
				<!-- Surfaces sit 8px outside the text. The resets undo Prose's own style for <pre>. -->
				<CodeBlock.Root
					code={block.code}
					class="-mx-2 mb-5 [&_pre]:m-0 [&_pre]:rounded-none [&_pre]:bg-transparent [&_pre]:shadow-none"
				/>
			{:else}
				<!-- Our own Markdown, rendered at build time. -->
				<!-- eslint-disable-next-line svelte/no-at-html-tags -->
				{@html block.html}
			{/if}
		{/each}
	</Prose.Root>
	{#if api.length}
		<ApiReference {api} class="mt-20" />
	{/if}
</DocsPage>
