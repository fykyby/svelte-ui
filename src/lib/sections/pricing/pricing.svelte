<script lang="ts" module>
	export type Plan = {
		name: string;
		/** Formatted price, e.g. "$29" or "Free". */
		price: string;
		/** Shown after the price, e.g. "/month". */
		period?: string;
		description?: string;
		features?: string[];
		/** Label of the plan's button. Without one (and without the `action` snippet), no button. */
		action?: string;
		href?: string;
		/**
		 * The plan to recommend: its button is the primary one, and it shows `badge`.
		 * Its card stays the same size as the others.
		 */
		featured?: boolean;
		/** Label shown beside the name of a featured plan, e.g. "Most popular". */
		badge?: string;
	};
</script>

<script lang="ts">
	import type { Snippet } from 'svelte';
	import CheckIcon from '@lucide/svelte/icons/check';
	import Section from '../section/section.svelte';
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
		tone?: 'default' | 'muted' | 'inverted';
		/** Replace a plan's button, e.g. to handle clicks instead of linking. */
		action?: Snippet<[Plan]>;
		class?: string;
	};

	let { eyebrow, title, description, plans, tone, action, class: className }: Props = $props();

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

<Section {tone} class={className} data-slot="pricing">
	{#if eyebrow || title || description}
		<SectionHeader {eyebrow} {title} {description} centered class="mb-16" />
	{/if}
	<div class={cn('grid gap-6', cols)}>
		{#each plans as plan (plan.name)}
			<div
				data-featured={plan.featured || undefined}
				class="flex flex-col gap-8 rounded-card glass p-(--card-padding)"
			>
				<div class="flex flex-col gap-4">
					<div class="flex min-h-6 items-center justify-between gap-3">
						<Heading level={3} size="headline" class="text-primary">{plan.name}</Heading>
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
						{#each plan.features as feature (feature)}
							<li class="flex gap-3">
								<CheckIcon class="size-5 shrink-0 text-primary" aria-hidden="true" />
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
