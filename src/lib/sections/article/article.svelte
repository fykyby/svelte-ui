<script lang="ts">
	import type { Snippet } from 'svelte';
	import Section from '../section/section.svelte';
	import type { SectionSpacing } from '../section/types.js';
	import SectionHeader from '../section/section-header.svelte';
	import Prose from '#lib/components/prose/prose.svelte';
	import ReadingColumn from '#lib/internal/reading-column.svelte';
	import { cn, type Content } from '#lib/utils.js';

	type Props = {
		/**
		 * The layout. `default`: one reading column. `split`: the text on the left, media on the
		 * right. `columns`: the text in two columns, media below.
		 */
		variant?: 'default' | 'split' | 'columns';
		eyebrow?: Content;
		title?: Content;
		description?: Content;
		/** The body: paragraphs, lists, quotes… styled by Prose. */
		children?: Snippet;
		/** Under the text, e.g. a button or a "Learn more" link. */
		actions?: Snippet;
		/** Image, screenshot or live component: beside the text in `split`, below it otherwise. */
		media?: Snippet;
		/** In `split`, puts the media on the left. */
		reverse?: boolean;
		tone?: 'default' | 'inverted';
		/** Space above and below: `compact` is about half. */
		spacing?: SectionSpacing;
		/** The section's id, to link to it: `#article`. */
		id?: string;
		class?: string;
	};

	let {
		variant = 'default',
		eyebrow,
		title,
		description,
		children,
		actions,
		media,
		reverse = false,
		tone,
		spacing,
		id,
		class: className
	}: Props = $props();

	const hasHeader = $derived(!!(eyebrow || title || description));
</script>

<!-- Header, body and actions, each only when given: 64px from header to body like every section,
     32px from the text to the actions like Hero and Newsletter. Prose styles the
     body: muted text, with bold run-in labels, headings and links in their own colors. -->
{#snippet text()}
	{#if hasHeader}
		<SectionHeader {eyebrow} {title} {description} class={cn((children || actions) && 'mb-16')} />
	{/if}
	{#if children}
		<Prose
			class={cn(
				variant === 'columns' && 'max-w-none gap-x-16 lg:columns-2 [&>*]:break-inside-avoid'
			)}
		>
			{@render children()}
		</Prose>
	{/if}
	{#if actions}
		<div class={cn('flex flex-wrap items-center gap-3', (hasHeader || children) && 'mt-8')}>
			{@render actions()}
		</div>
	{/if}
{/snippet}

<Section {id} {tone} {spacing} class={className} data-slot="article" data-variant={variant}>
	{#if variant === 'split'}
		<!-- Top-aligned: centering media against a long text leaves it floating mid-page. -->
		<div class="grid items-start gap-16 lg:grid-cols-2">
			<div class={cn(reverse && 'lg:order-last')}>{@render text()}</div>
			{#if media}<div class="w-full min-w-0">{@render media()}</div>{/if}
		</div>
	{:else if variant === 'columns'}
		{@render text()}
		{#if media}<div class="mt-16 w-full">{@render media()}</div>{/if}
	{:else}
		<ReadingColumn>
			{@render text()}
			{#if media}<div class="mt-16 w-full">{@render media()}</div>{/if}
		</ReadingColumn>
	{/if}
</Section>
