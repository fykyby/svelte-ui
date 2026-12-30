<script lang="ts" module>
	export type { ComparisonColumn, ComparisonFeature } from './types.js';
</script>

<script lang="ts">
	import type { Snippet } from 'svelte';
	import CheckIcon from '@lucide/svelte/icons/check';
	import MinusIcon from '@lucide/svelte/icons/minus';
	import Section from '../section/section.svelte';
	import type { SectionSpacing } from '../section/types.js';
	import SectionHeader from '../section/section-header.svelte';
	import type { ComparisonColumn, ComparisonFeature } from './types.js';
	import Button from '#lib/components/button/button.svelte';
	import { cn, type Content } from '#lib/utils.js';
	import { useStrings } from '#lib/components/strings/context.js';

	type Props = {
		eyebrow?: Content;
		title?: Content;
		description?: Content;
		/** What's compared: products, plans or versions. Pricing's plans work as they are. */
		columns: ComparisonColumn[];
		features: ComparisonFeature[];
		/** Text of the first column's heading, for screen readers. */
		featureLabel?: string;
		tone?: 'default' | 'inverted';
		/** Space above and below: `compact` is about half. */
		spacing?: SectionSpacing;
		/** Replace a column's button, e.g. to handle clicks instead of linking. */
		action?: Snippet<[ComparisonColumn]>;
		/** The section's id, to link to it: `#comparison-table`. */
		id?: string;
		class?: string;
	};

	let {
		eyebrow,
		title,
		description,
		columns,
		features,
		featureLabel,
		tone,
		spacing,
		action,
		id,
		class: className
	}: Props = $props();

	const strings = useStrings();

	const hasActions = $derived(!!action || columns.some((c) => c.action));
	// Every cell has the same padding, so the compared columns are equal; the card adds the rest, so
	// text sits 28px (the card padding) from its edges.
	const cell = 'px-3';
</script>

{#snippet value(v: boolean | string)}
	{#if v === true}
		<CheckIcon class="mx-auto size-5 text-primary-text" aria-hidden="true" />
		<span class="sr-only">{strings.included}</span>
	{:else if v === false}
		<MinusIcon class="mx-auto size-5 text-muted-foreground" aria-hidden="true" />
		<span class="sr-only">{strings.notIncluded}</span>
	{:else}
		{v}
	{/if}
{/snippet}

<!-- Products, plans or versions against features. -->
<Section {id} {tone} {spacing} class={className} data-slot="comparison-table">
	{#if eyebrow || title || description}
		<SectionHeader {eyebrow} {title} {description} centered class="mb-16" />
	{/if}
	<!-- Narrower than the reading width, it scrolls sideways inside its card. relative: the cells'
	     hidden labels are absolutely positioned, so without it they widen the whole page. -->
	<div
		class="relative overflow-x-auto rounded-card glass px-[calc(var(--card-padding)-var(--spacing)*3)] pb-(--card-padding)"
	>
		<table class="w-full min-w-(--reading-width) table-fixed border-collapse text-subhead">
			<thead>
				<tr class="align-top">
					<th scope="col" class={cn(cell, 'w-1/3 pt-(--card-padding) pb-6 text-left')}>
						<span class="sr-only">{featureLabel ?? strings.feature}</span>
					</th>
					{#each columns as column, c (c)}
						<th scope="col" class={cn(cell, 'pt-(--card-padding) pb-6 text-center font-normal')}>
							<div class="flex h-full flex-col items-center gap-2">
								<span class="text-headline text-primary-text">{column.name}</span>
								{#if column.price}
									<span class="flex items-baseline gap-1">
										<span class="text-title-3 tabular-nums">{column.price}</span>
										{#if column.period}
											<span class="text-subhead text-muted-foreground">{column.period}</span>
										{/if}
									</span>
								{/if}
								{#if hasActions}
									<div class="mt-2 flex w-full flex-col">
										{#if action}
											{@render action(column)}
										{:else if column.action}
											<Button
												href={column.href}
												size="sm"
												variant={column.featured ? 'default' : 'outline'}
											>
												{column.action}
											</Button>
										{/if}
									</div>
								{/if}
							</div>
						</th>
					{/each}
				</tr>
			</thead>
			<tbody>
				{#each features as feature, i (i)}
					{#if feature.group && feature.group !== features[i - 1]?.group}
						<tr class="border-t border-border">
							<th
								scope="colgroup"
								colspan={columns.length + 1}
								class={cn(cell, 'pt-8 pb-3 text-left text-headline')}
							>
								{feature.group}
							</th>
						</tr>
					{/if}
					<tr class="border-t border-border">
						<th scope="row" class={cn(cell, 'py-3 text-left font-normal')}>{feature.name}</th>
						{#each columns, p (p)}
							<td class={cn(cell, 'py-3 text-center tabular-nums')}>
								{@render value(feature.values[p] ?? false)}
							</td>
						{/each}
					</tr>
				{/each}
			</tbody>
		</table>
	</div>
</Section>
