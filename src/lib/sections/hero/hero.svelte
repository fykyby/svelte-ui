<script lang="ts">
	import type { Snippet } from 'svelte';
	import Section from '../section/section.svelte';
	import type { SectionSpacing } from '../section/types.js';
	import SectionHeader from '../section/section-header.svelte';
	import { cn, type Content } from '#lib/utils.js';

	type Props = {
		/** `default`: text centered, media below. `split`: text left, media right. */
		variant?: 'default' | 'split';
		/** Small label above the title. */
		eyebrow?: Content;
		title: Content;
		description?: Content;
		/** Buttons / links. */
		actions?: Snippet;
		/** Image, screenshot, chart… */
		media?: Snippet;
		tone?: 'default' | 'inverted';
		/** Space above and below: `compact` is about half. */
		spacing?: SectionSpacing;
		/** The section's id, to link to it: `#hero`. */
		id?: string;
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
		spacing,
		id,
		class: className
	}: Props = $props();

	const centered = $derived(variant === 'default');
</script>

<Section {id} {tone} {spacing} class={className} data-slot="hero">
	<div class={cn('grid items-center gap-16', centered ? 'justify-items-center' : 'lg:grid-cols-2')}>
		<div class={cn('flex flex-col gap-8', centered ? 'items-center' : 'items-start')}>
			<SectionHeader level={1} {eyebrow} {title} {description} {centered} />
			{#if actions}
				<div class={cn('flex flex-wrap gap-3', centered && 'justify-center')}>
					{@render actions()}
				</div>
			{/if}
		</div>
		{#if media}
			<div class="w-full">{@render media()}</div>
		{/if}
	</div>
</Section>
