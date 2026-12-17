<script lang="ts">
	import type { Snippet } from 'svelte';
	import Section from '../section/section.svelte';
	import Heading from '#lib/components/heading/heading.svelte';
	import Text from '#lib/components/text/text.svelte';
	import { cn } from '#lib/utils.js';

	type Props = {
		/** `default`: text centered, media below. `split`: text left, media right. */
		variant?: 'default' | 'split';
		/** Small label above the title (string or snippet, e.g. a Badge). */
		eyebrow?: string | Snippet;
		title: string | Snippet;
		description?: string | Snippet;
		/** Buttons / links. */
		actions?: Snippet;
		/** Image, screenshot, chart… */
		media?: Snippet;
		tone?: 'default' | 'muted' | 'inverted';
		class?: string;
	};

	let {
		variant = 'default',
		eyebrow,
		title,
		description,
		actions,
		media,
		tone,
		class: className
	}: Props = $props();

	const centered = $derived(variant === 'default');
</script>

{#snippet text(value: string | Snippet)}
	{#if typeof value === 'string'}{value}{:else}{@render value()}{/if}
{/snippet}

<Section {tone} class={className} data-slot="hero">
	<div
		class={cn(
			'grid items-center gap-16',
			centered ? 'justify-items-center text-center' : 'lg:grid-cols-2'
		)}
	>
		<div class={cn('flex flex-col gap-7', centered ? 'max-w-3xl items-center' : 'items-start')}>
			{#if eyebrow}
				<Text as="div" size="subhead" muted class="font-medium">{@render text(eyebrow)}</Text>
			{/if}
			<Heading level={1} size="display">
				{@render text(title)}
			</Heading>
			{#if description}
				<Text size="lead" muted class="max-w-2xl">
					{@render text(description)}
				</Text>
			{/if}
			{#if actions}
				<div class="mt-2 flex flex-wrap gap-3">{@render actions()}</div>
			{/if}
		</div>
		{#if media}
			<div class={cn('w-full', centered && 'max-w-5xl')}>{@render media()}</div>
		{/if}
	</div>
</Section>
