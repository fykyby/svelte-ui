<script lang="ts" module>
	export type { Plan } from './types.js';
</script>

<script lang="ts">
	import type { Plan } from './types.js';
	import type { Snippet } from 'svelte';
	import CheckIcon from '@lucide/svelte/icons/check';
	import Section from '../section/section.svelte';
	import type { SectionSpacing } from '../section/types.js';
	import SectionHeader from '../section/section-header.svelte';
	import Heading from '#lib/components/heading/heading.svelte';
	import Text from '#lib/components/text/text.svelte';
	import Badge from '#lib/components/badge/badge.svelte';
	import Button from '#lib/components/button/button.svelte';
	import { cn, type Content } from '#lib/utils.js';

	type Props = {
		eyebrow?: Content;
		title?: Content;
		description?: Content;
		plans: Plan[];
		tone?: 'default' | 'inverted';
		/** Space above and below: `compact` is about half. */
		spacing?: SectionSpacing;
		/** Replace a plan's button, e.g. to handle clicks instead of linking. */
		action?: Snippet<[Plan]>;
		/** The section's id, to link to it: `#pricing`. */
		id?: string;
		class?: string;
	};

	let {
		eyebrow,
		title,
		description,
		plans,
		tone,
		spacing,
		action,
		id,
		class: className
	}: Props = $props();

	// A lone plan is one centered column at the reading width; more plans fill the container.
	const cols = $derived(
		[
			'mx-auto w-full max-w-(--reading-width)',
			'sm:grid-cols-2',
			'lg:grid-cols-3',
			'sm:grid-cols-2 xl:grid-cols-4'
		][Math.min(plans.length, 4) - 1]
	);
</script>

<Section {id} {tone} {spacing} class={className} data-slot="pricing">
	{#if eyebrow || title || description}
		<SectionHeader {eyebrow} {title} {description} centered class="mb-16" />
	{/if}
	<div class={cn('grid gap-6', cols)}>
		{#each plans as plan, i (i)}
			<div
				data-featured={plan.featured || undefined}
				class="flex flex-col gap-8 rounded-card glass p-(--card-padding)"
			>
				<div class="flex flex-col gap-4">
					<div class="flex min-h-6 items-center justify-between gap-3">
						<Heading level={3} size="headline" class="text-primary-text">{plan.name}</Heading>
						{#if plan.featured && plan.badge}<Badge>{plan.badge}</Badge>{/if}
					</div>
					<p class="flex items-baseline gap-1">
						<span class="text-title-2 tabular-nums">{plan.price}</span>
						{#if plan.period}
							<span class="text-subhead text-muted-foreground">{plan.period}</span>
						{/if}
					</p>
					{#if plan.description}
						<Text size="subhead" muted class="leading-relaxed">{plan.description}</Text>
					{/if}
				</div>
				{#if plan.features?.length}
					<ul class="flex flex-col gap-3 text-subhead">
						{#each plan.features as feature, j (j)}
							<li class="flex gap-3">
								<CheckIcon class="size-5 shrink-0 text-primary-text" aria-hidden="true" />
								{feature}
							</li>
						{/each}
					</ul>
				{/if}
				<!-- Pinned to the bottom, so the buttons line up across plans. -->
				{#if action || plan.action}
					<div class="mt-auto flex flex-col">
						{#if action}
							{@render action(plan)}
						{:else}
							<Button href={plan.href} variant={plan.featured ? 'default' : 'outline'}>
								{plan.action}
							</Button>
						{/if}
					</div>
				{/if}
			</div>
		{/each}
	</div>
</Section>
