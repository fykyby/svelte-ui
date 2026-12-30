<script lang="ts">
	import type { Snippet } from 'svelte';
	import Section from '../section/section.svelte';
	import type { SectionSpacing } from '../section/types.js';
	import SectionHeader from '../section/section-header.svelte';
	import { cn, type Content } from '#lib/utils.js';

	type Props = {
		/** `default`: text and actions centered. `split`: text and actions left, media right. */
		variant?: 'default' | 'split';
		/** Put the call to action in a glass panel. */
		card?: boolean;
		/** Small label above the title. */
		eyebrow?: Content;
		title: Content;
		description?: Content;
		actions?: Snippet;
		/** Image, screenshot or live component, beside the text in the `split` variant. */
		media?: Snippet;
		tone?: 'default' | 'inverted';
		/** Space above and below: `compact` is about half. */
		spacing?: SectionSpacing;
		/** The section's id, to link to it: `#cta`. */
		id?: string;
		class?: string;
	};

	let {
		variant = 'default',
		card = false,
		eyebrow,
		title,
		description,
		actions,
		media,
		tone,
		spacing,
		id,
		class: className
	}: Props = $props();
</script>

<Section {id} {tone} {spacing} class={className} data-slot="cta" data-variant={variant}>
	<div
		class={cn(
			variant === 'split'
				? 'grid items-center gap-16 lg:grid-cols-2'
				: 'flex flex-col items-center text-center',
			card && 'rounded-dialog glass px-6 py-20 sm:px-16'
		)}
	>
		<div class={cn('flex flex-col gap-8', variant === 'default' && 'items-center')}>
			<SectionHeader {eyebrow} {title} {description} centered={variant === 'default'} />
			{#if actions}
				<div class={cn('flex shrink-0 flex-wrap gap-3', variant === 'default' && 'justify-center')}>
					{@render actions()}
				</div>
			{/if}
		</div>
		{#if media && variant === 'split'}
			<div class="w-full min-w-0">{@render media()}</div>
		{/if}
	</div>
</Section>
