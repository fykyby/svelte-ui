<script lang="ts" module>
	export type Stat = {
		/** The figure, already formatted: "8,000+", "99.9%", "$70M". */
		value: string;
		/** What it counts. */
		label: string;
	};
</script>

<script lang="ts">
	import type { Snippet } from 'svelte';
	import Section from '../section/section.svelte';
	import type { SectionSpacing } from '../section/types.js';
	import SectionHeader from '../section/section-header.svelte';
	import { cn, type Content } from '#lib/utils.js';

	type Props = {
		/**
		 * The layout. `default`: centered heading over a row of stats. `split`: heading and stats
		 * on the left, media on the right.
		 */
		variant?: 'default' | 'split';
		/** Put each stat on a glass card instead of beside a rule. */
		card?: boolean;
		eyebrow?: Content;
		title?: Content;
		description?: Content;
		stats: Stat[];
		/** Image, chart or live component, for the `split` variant. */
		media?: Snippet;
		tone?: 'default' | 'inverted';
		/** Space above and below: `compact` is about half. */
		spacing?: SectionSpacing;
		/** Override how a single stat is rendered. */
		item?: Snippet<[Stat]>;
		/** The section's id, to link to it: `#stats`. */
		id?: string;
		class?: string;
	};

	let {
		variant = 'default',
		card = false,
		eyebrow,
		title,
		description,
		stats,
		media,
		tone,
		spacing,
		item,
		id,
		class: className
	}: Props = $props();

	const split = $derived(variant === 'split');
	const hasHeader = $derived(!!(eyebrow || title || description));
	// One row on large screens, as many columns as stats; two columns in the split's half.
	const cols = $derived(
		split
			? 'sm:grid-cols-2'
			: ['', 'sm:grid-cols-2', 'sm:grid-cols-3', 'sm:grid-cols-2 lg:grid-cols-4'][
					Math.min(stats.length, 4) - 1
				]
	);
</script>

{#snippet list()}
	<!-- A stat is a term/value pair, so screen readers read "Creators on the platform: 8,000+".
	     The value still shows first. -->
	<dl class={cn('grid', card ? 'gap-6' : 'gap-12', cols)}>
		{#each stats as stat, i (i)}
			{#if item}
				{@render item(stat)}
			{:else}
				<div
					class={cn(
						'flex flex-col-reverse justify-end gap-2',
						card ? 'rounded-card glass p-(--card-padding)' : 'border-l border-glass-edge pl-6'
					)}
				>
					<dt class="text-subhead text-muted-foreground">{stat.label}</dt>
					<dd class="text-title-2 tabular-nums">{stat.value}</dd>
				</div>
			{/if}
		{/each}
	</dl>
{/snippet}

<Section {id} {tone} {spacing} class={className} data-slot="stats" data-variant={variant}>
	{#if split}
		<div class="grid items-center gap-16 lg:grid-cols-2">
			<div>
				{#if hasHeader}<SectionHeader {eyebrow} {title} {description} class="mb-16" />{/if}
				{@render list()}
			</div>
			{#if media}<div class="w-full min-w-0">{@render media()}</div>{/if}
		</div>
	{:else}
		{#if hasHeader}<SectionHeader {eyebrow} {title} {description} centered class="mb-16" />{/if}
		{@render list()}
	{/if}
</Section>
