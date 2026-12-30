<script lang="ts" module>
	import type { Component } from 'svelte';

	export type Feature = {
		title: string;
		description?: string;
		icon?: Component;
		/** Adds a "Learn more" link under the description. */
		href?: string;
	};
</script>

<script lang="ts">
	import type { Snippet } from 'svelte';
	import ArrowRightIcon from '@lucide/svelte/icons/arrow-right';
	import Section from '../section/section.svelte';
	import type { SectionSpacing } from '../section/types.js';
	import SectionHeader from '../section/section-header.svelte';
	import Heading from '#lib/components/heading/heading.svelte';
	import Text from '#lib/components/text/text.svelte';
	import Link from '#lib/components/link/link.svelte';
	import { cn, type Content } from '#lib/utils.js';
	import { useStrings } from '#lib/components/strings/context.js';

	type Props = {
		/**
		 * The layout. `grid`: centered heading over a grid. `media`: heading and a list of features
		 * beside an image or screenshot. `side`: heading on the left, a two-column grid on the right.
		 */
		variant?: 'grid' | 'media' | 'side';
		/** Put each feature on a glass card. */
		card?: boolean;
		/**
		 * Where a feature's icon goes in the `grid` and `side` layouts: `tile`, in a tinted square
		 * above the title, or `inline`, beside the title. The `media` list keeps it beside the text.
		 */
		icon?: 'tile' | 'inline';
		eyebrow?: Content;
		title?: Content;
		description?: Content;
		features: Feature[];
		/** Columns of the `grid` layout on large screens. */
		columns?: 2 | 3 | 4;
		/** Image, screenshot or live component, for the `media` variant. */
		media?: Snippet;
		/** Put the media first (on the left) in the `media` variant. */
		reverse?: boolean;
		/** Text of the link shown for features with an `href`. */
		linkLabel?: string;
		tone?: 'default' | 'inverted';
		/** Space above and below: `compact` is about half. */
		spacing?: SectionSpacing;
		/** Override how a single feature is rendered. */
		item?: Snippet<[Feature]>;
		/** The section's id, to link to it: `#features`. */
		id?: string;
		class?: string;
	};

	let {
		variant = 'grid',
		card = false,
		icon = 'tile',
		eyebrow,
		title,
		description,
		features,
		columns = 3,
		media,
		reverse = false,
		linkLabel,
		tone,
		spacing,
		item,
		id,
		class: className
	}: Props = $props();

	const strings = useStrings();

	const cols = {
		2: 'sm:grid-cols-2',
		3: 'sm:grid-cols-2 lg:grid-cols-3',
		4: 'sm:grid-cols-2 lg:grid-cols-4'
	};

	const hasHeader = $derived(!!(eyebrow || title || description));
	const surface = 'rounded-card glass p-(--card-padding)';
	// Cards sit closer together than plain features, which need the room to stay apart.
	const gap = $derived(card ? 'gap-6' : 'gap-12');
	// "Push to deploy. Lorem ipsum…": the inline title of the media list ends a sentence.
	const sentence = (text: string) => (/[.!?…:]$/.test(text) ? text : `${text}.`);
</script>

{#snippet header(centered: boolean)}
	<SectionHeader
		{eyebrow}
		{title}
		{description}
		{centered}
		class={cn(variant !== 'side' && 'mb-16')}
	/>
{/snippet}

{#snippet link(feature: Feature)}
	{#if feature.href}
		<Link href={feature.href} class="mt-2 inline-flex w-fit items-center gap-1 text-subhead">
			{linkLabel ?? strings.learnMore}<ArrowRightIcon class="size-4" />
		</Link>
	{/if}
{/snippet}

<!-- Icon, title, description and link; on a card or on the page. -->
{#snippet block(feature: Feature)}
	{#if item}
		{@render item(feature)}
	{:else}
		<div class={cn('flex flex-col gap-2', card && surface)}>
			{#if feature.icon && icon === 'tile'}
				<div
					class="mb-3 flex size-12 items-center justify-center rounded-item bg-primary/12 text-primary-text"
				>
					<feature.icon class="size-5" />
				</div>
			{/if}
			<Heading level={3} class={cn(icon === 'inline' && 'flex items-center gap-2')}>
				{#if feature.icon && icon === 'inline'}
					<feature.icon class="size-5 shrink-0 text-primary-text" />
				{/if}
				{feature.title}
			</Heading>
			{#if feature.description}
				<Text size="subhead" muted class="leading-relaxed">{feature.description}</Text>
			{/if}
			{@render link(feature)}
		</div>
	{/if}
{/snippet}

<Section {id} {tone} {spacing} class={className} data-slot="features" data-variant={variant}>
	{#if variant === 'media'}
		<div class="grid items-center gap-16 lg:grid-cols-2">
			<div>
				{#if hasHeader}{@render header(false)}{/if}
				<dl class={cn('flex flex-col', card ? 'gap-6' : 'gap-8')}>
					{#each features as feature, i (i)}
						{#if item}
							{@render item(feature)}
						{:else}
							<!-- The icon hangs in the left padding, level with the first line. -->
							<div
								class={cn(
									'relative pl-8 text-subhead leading-relaxed text-muted-foreground',
									card && [surface, 'pl-[calc(var(--card-padding)+--spacing(8))]']
								)}
							>
								<dt class="inline font-semibold text-foreground">
									{#if feature.icon}
										<feature.icon
											class={cn(
												'absolute top-0.5 left-0 size-5 text-primary-text',
												card &&
													'top-[calc(var(--card-padding)+--spacing(0.5))] left-(--card-padding)'
											)}
										/>
									{/if}
									{sentence(feature.title)}
								</dt>
								{#if feature.description}<dd class="inline">{feature.description}</dd>{/if}
								{#if feature.href}<dd class="flex">{@render link(feature)}</dd>{/if}
							</div>
						{/if}
					{/each}
				</dl>
			</div>
			{#if media}
				<div class={cn('w-full', reverse && 'lg:order-first')}>{@render media()}</div>
			{/if}
		</div>
	{:else if variant === 'side'}
		<div class="grid gap-16 lg:grid-cols-5">
			{#if hasHeader}<div class="lg:col-span-2">{@render header(false)}</div>{/if}
			<div class={cn('grid sm:grid-cols-2 lg:col-span-3 lg:col-start-3', gap)}>
				{#each features as feature, i (i)}
					{@render block(feature)}
				{/each}
			</div>
		</div>
	{:else}
		{#if hasHeader}{@render header(true)}{/if}
		<div class={cn('grid', gap, cols[columns])}>
			{#each features as feature, i (i)}
				{@render block(feature)}
			{/each}
		</div>
	{/if}
</Section>
