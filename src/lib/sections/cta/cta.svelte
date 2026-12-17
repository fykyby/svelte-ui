<script lang="ts">
	import type { Snippet } from 'svelte';
	import Section from '../section/section.svelte';
	import Heading from '#lib/components/heading/heading.svelte';
	import Text from '#lib/components/text/text.svelte';
	import { cn } from '#lib/utils.js';

	type Props = {
		/** `default`: centered text and actions. `card`: the same inside a glass panel. `banner`: full-width inverted band. */
		variant?: 'default' | 'card' | 'banner';
		title: string;
		description?: string;
		actions?: Snippet;
		tone?: 'default' | 'muted' | 'inverted';
		class?: string;
	};

	let {
		variant = 'default',
		title,
		description,
		actions,
		tone = variant === 'banner' ? 'inverted' : 'default',
		class: className
	}: Props = $props();
</script>

<Section {tone} class={className} data-slot="cta">
	<div
		class={cn(
			'flex flex-col gap-8',
			'items-center text-center',
			variant === 'card' && 'rounded-dialog glass px-6 py-20 sm:px-16',
			variant === 'default' && 'px-6 py-20 sm:px-16'
		)}
	>
		<div class="flex max-w-2xl flex-col items-center gap-3">
			<Heading level={2} size="title-1">{title}</Heading>
			{#if description}
				<Text size="lead" muted>{description}</Text>
			{/if}
		</div>
		{#if actions}
			<div class="flex shrink-0 flex-wrap gap-3">{@render actions()}</div>
		{/if}
	</div>
</Section>
