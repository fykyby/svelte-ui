<script lang="ts">
	import Heading from '#lib/components/heading/heading.svelte';
	import Text from '#lib/components/text/text.svelte';
	import ContentView from '#lib/internal/content.svelte';
	import { cn, type Content } from '#lib/utils.js';

	type Props = {
		/** Small label above the title. */
		eyebrow?: Content;
		title?: Content;
		description?: Content;
		/** 1 for the page's hero (display size), 2 for every other section. */
		level?: 1 | 2;
		/** Center the text, for a header above the section's content. */
		centered?: boolean;
		id?: string;
		class?: string;
	};

	let {
		eyebrow,
		title,
		description,
		level = 2,
		centered = false,
		id,
		class: className
	}: Props = $props();
</script>

<!-- A section's eyebrow, title and description. Every section draws its header with this. It is
     at most the reading width, like every single centered column. -->
<div
	{id}
	data-slot="section-header"
	class={cn(
		'flex max-w-(--reading-width) flex-col gap-4',
		centered && 'mx-auto items-center text-center',
		className
	)}
>
	{#if eyebrow}
		<Text as="div" size="subhead" muted class="font-medium"><ContentView value={eyebrow} /></Text>
	{/if}
	{#if title}
		<Heading {level} size={level === 1 ? 'display' : 'title-1'}>
			<ContentView value={title} />
		</Heading>
	{/if}
	{#if description}
		<Text size="lead" muted><ContentView value={description} /></Text>
	{/if}
</div>
