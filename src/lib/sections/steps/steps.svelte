<script lang="ts" module>
	import type { ImageSource } from '#lib/internal/image.js';

	export type Step = {
		title: string;
		description?: string;
		/**
		 * Shown above the step, e.g. a screenshot of it. An image URL, or an object with `src`,
		 * `srcset`, `sizes` and so on. Loads lazily; for one visible as the page opens, pass an
		 * object with `loading: 'eager'`.
		 */
		image?: ImageSource;
		imageAlt?: string;
	};
</script>

<script lang="ts">
	import type { Snippet } from 'svelte';
	import Section from '../section/section.svelte';
	import type { SectionSpacing } from '../section/types.js';
	import SectionHeader from '../section/section-header.svelte';
	import Heading from '#lib/components/heading/heading.svelte';
	import Text from '#lib/components/text/text.svelte';
	import Image from '#lib/internal/image.svelte';
	import { cn, type Content } from '#lib/utils.js';

	type Props = {
		eyebrow?: Content;
		title?: Content;
		description?: Content;
		/** Two to four steps read best: one row on large screens. */
		steps: Step[];
		/** Put each step on a glass card. */
		card?: boolean;
		tone?: 'default' | 'inverted';
		/** Space above and below: `compact` is about half. */
		spacing?: SectionSpacing;
		/** Override how a single step's text is rendered. Its number stays. */
		item?: Snippet<[Step, number]>;
		/** The section's id, to link to it: `#steps`. */
		id?: string;
		class?: string;
	};

	let {
		eyebrow,
		title,
		description,
		steps,
		card = false,
		tone,
		spacing,
		item,
		id,
		class: className
	}: Props = $props();

	const cols = $derived(
		['', 'sm:grid-cols-2', 'sm:grid-cols-2 lg:grid-cols-3', 'sm:grid-cols-2 lg:grid-cols-4'][
			Math.min(steps.length, 4) - 1
		]
	);
	// Cards sit closer together than plain steps, as in Features.
	const gap = $derived(card ? 'gap-6' : 'gap-12');
</script>

<!-- "How it works": numbered steps in a row. The list is an <ol>, so screen readers hear the
     order; the drawn numbers are decoration. -->
<Section {id} {tone} {spacing} class={className} data-slot="steps">
	{#if eyebrow || title || description}
		<SectionHeader {eyebrow} {title} {description} centered class="mb-16" />
	{/if}
	<ol class={cn('grid', gap, cols)}>
		{#each steps as step, i (i)}
			<!-- On a card the image runs edge to edge, as in Posts. -->
			<li class={cn('flex flex-col gap-6', card && 'overflow-hidden rounded-card glass')}>
				{#if step.image}
					<Image
						source={step.image}
						alt={step.imageAlt ?? ''}
						class={cn('aspect-3/2 w-full bg-fill object-cover', !card && 'rounded-card')}
					/>
				{/if}
				<div
					class={cn(
						'flex flex-col gap-2',
						card && 'px-(--card-padding) pb-(--card-padding)',
						card && !step.image && 'pt-(--card-padding)'
					)}
				>
					<!-- On a row of plain steps, a line leads from each number to the next one. -->
					<div class="mb-3 flex items-center gap-4" aria-hidden="true">
						<span
							class="flex size-12 shrink-0 items-center justify-center rounded-control bg-primary/12 text-headline text-primary-text tabular-nums"
						>
							{i + 1}
						</span>
						{#if !card && i < steps.length - 1}
							<span class="hidden h-0.5 flex-1 rounded-control bg-fill-strong lg:-mr-8 lg:block"
							></span>
						{/if}
					</div>
					{#if item}
						{@render item(step, i)}
					{:else}
						<Heading level={3}>{step.title}</Heading>
						{#if step.description}
							<Text size="subhead" muted class="leading-relaxed">{step.description}</Text>
						{/if}
					{/if}
				</div>
			</li>
		{/each}
	</ol>
</Section>
