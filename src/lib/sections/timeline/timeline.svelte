<script lang="ts" module>
	export type TimelineEntry = {
		/** Formatted date, e.g. "June 2026". */
		date: string;
		/** Machine-readable date for the <time> element, e.g. "2026-06". */
		datetime?: string;
		title: string;
		description?: string;
		/** A short label beside the date, e.g. a version number. */
		badge?: string;
		/** Links the title, e.g. to release notes. */
		href?: string;
	};
</script>

<script lang="ts">
	import type { Snippet } from 'svelte';
	import Section from '../section/section.svelte';
	import type { SectionSpacing } from '../section/types.js';
	import SectionHeader from '../section/section-header.svelte';
	import Badge from '#lib/components/badge/badge.svelte';
	import Link from '#lib/components/link/link.svelte';
	import ReadingColumn from '#lib/internal/reading-column.svelte';
	import { cn, type Content } from '#lib/utils.js';

	type Props = {
		eyebrow?: Content;
		title?: Content;
		description?: Content;
		/** Newest first, for a changelog; oldest first, for a history. */
		entries: TimelineEntry[];
		tone?: 'default' | 'inverted';
		/** Space above and below: `compact` is about half. */
		spacing?: SectionSpacing;
		/** Override how a single entry's text is rendered. The dot and line stay. */
		item?: Snippet<[TimelineEntry]>;
		/** The section's id, to link to it: `#timeline`. */
		id?: string;
		class?: string;
	};

	let {
		eyebrow,
		title,
		description,
		entries,
		tone,
		spacing,
		item,
		id,
		class: className
	}: Props = $props();
</script>

<!-- Dated entries on a vertical line: a changelog, a company history, a roadmap. One column at
     the reading width. -->
<Section {id} {tone} {spacing} class={className} data-slot="timeline">
	{#if eyebrow || title || description}
		<SectionHeader {eyebrow} {title} {description} centered class="mb-16" />
	{/if}
	<ReadingColumn>
		<ol class="flex flex-col">
			{#each entries as entry, i (i)}
				<!-- The dot sits level with the date line. The line runs between one dot and the
				     next, 8px from each. -->
				<li
					class={cn(
						'relative pl-8',
						i < entries.length - 1 &&
							'pb-12 before:absolute before:top-6.5 before:bottom-0.5 before:left-1.25 before:w-0.5 before:rounded-control before:bg-fill-strong'
					)}
				>
					<span class="absolute top-1.5 left-0 size-3 rounded-control bg-primary" aria-hidden="true"
					></span>
					{#if item}
						{@render item(entry)}
					{:else}
						<div class="flex flex-col gap-3">
							<div class="flex min-h-6 items-center gap-3 text-footnote text-muted-foreground">
								<time datetime={entry.datetime}>{entry.date}</time>
								{#if entry.badge}<Badge variant="secondary">{entry.badge}</Badge>{/if}
							</div>
							<div class="flex flex-col gap-2">
								<h3 class="text-headline">
									{#if entry.href}
										<Link href={entry.href}>{entry.title}</Link>
									{:else}
										{entry.title}
									{/if}
								</h3>
								{#if entry.description}
									<p class="text-subhead leading-relaxed text-muted-foreground">
										{entry.description}
									</p>
								{/if}
							</div>
						</div>
					{/if}
				</li>
			{/each}
		</ol>
	</ReadingColumn>
</Section>
