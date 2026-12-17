<script lang="ts" module>
	import type { Component } from 'svelte';

	export type Feature = {
		title: string;
		description: string;
		icon?: Component;
	};
</script>

<script lang="ts">
	import type { Snippet } from 'svelte';
	import Section from '../section/section.svelte';
	import Heading from '#lib/components/heading/heading.svelte';
	import Text from '#lib/components/text/text.svelte';
	import { cn } from '#lib/utils.js';

	type Props = {
		eyebrow?: string;
		title?: string;
		description?: string;
		features: Feature[];
		columns?: 2 | 3 | 4;
		tone?: 'default' | 'muted' | 'inverted';
		/** Override how a single feature is rendered. */
		item?: Snippet<[Feature]>;
		class?: string;
	};

	let {
		eyebrow,
		title,
		description,
		features,
		columns = 3,
		tone,
		item,
		class: className
	}: Props = $props();

	const cols = {
		2: 'sm:grid-cols-2',
		3: 'sm:grid-cols-2 lg:grid-cols-3',
		4: 'sm:grid-cols-2 lg:grid-cols-4'
	};
</script>

<Section {tone} class={className} data-slot="feature-grid">
	{#if eyebrow || title || description}
		<div class="mx-auto mb-16 flex max-w-2xl flex-col gap-4 text-center">
			{#if eyebrow}<Text size="subhead" muted class="font-medium">{eyebrow}</Text>{/if}
			{#if title}<Heading level={2} size="title-1">{title}</Heading>{/if}
			{#if description}<Text size="lead" muted>{description}</Text>{/if}
		</div>
	{/if}
	<div class={cn('grid gap-6', cols[columns])}>
		{#each features as feature (feature.title)}
			{#if item}
				{@render item(feature)}
			{:else}
				<div class="flex flex-col gap-2 rounded-card glass p-(--card-padding)">
					{#if feature.icon}
						<div
							class="mb-3 flex size-12 items-center justify-center rounded-item bg-primary/12 text-primary"
						>
							<feature.icon class="size-5" />
						</div>
					{/if}
					<Heading level={3}>{feature.title}</Heading>
					<Text size="subhead" muted class="leading-relaxed">{feature.description}</Text>
				</div>
			{/if}
		{/each}
	</div>
</Section>
