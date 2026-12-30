<script lang="ts" module>
	export type Logo = {
		/** Image URL. A wordmark or mark on a transparent background. */
		src: string;
		/** The company's name, read out in place of the logo. */
		alt: string;
		/** Links the logo, e.g. to a case study. */
		href?: string;
	};
</script>

<script lang="ts">
	import type { Snippet } from 'svelte';
	import Section from '../section/section.svelte';
	import type { SectionSpacing } from '../section/types.js';
	import SectionHeader from '../section/section-header.svelte';
	import Link from '#lib/components/link/link.svelte';
	import { cn, type Content } from '#lib/utils.js';

	type Props = {
		eyebrow?: Content;
		title?: Content;
		description?: Content;
		logos: Logo[];
		/**
		 * Draw every logo in one muted color that follows the theme, so mixed brand colors sit
		 * calmly together and work in dark mode. Turn off to show the images as they are.
		 */
		monochrome?: boolean;
		tone?: 'default' | 'inverted';
		/** Space above and below: `compact` is about half. */
		spacing?: SectionSpacing;
		/** Override how a single logo is rendered. */
		item?: Snippet<[Logo]>;
		/** The section's id, to link to it: `#logo-cloud`. */
		id?: string;
		class?: string;
	};

	let {
		eyebrow,
		title,
		description,
		logos,
		monochrome = true,
		tone,
		spacing,
		item,
		id,
		class: className
	}: Props = $props();

	// One row on large screens for up to six logos; even rows of three, then two, below that.
	const cols = $derived(
		[
			'grid-cols-1',
			'grid-cols-2',
			'grid-cols-3',
			'grid-cols-2 lg:grid-cols-4',
			'grid-cols-2 sm:grid-cols-3 lg:grid-cols-5',
			'grid-cols-2 sm:grid-cols-3 lg:grid-cols-6'
		][Math.min(logos.length, 6) - 1] ?? 'grid-cols-2 sm:grid-cols-3 lg:grid-cols-6'
	);
</script>

<!-- The image sets the logo's size; in monochrome it's hidden and its shape, used as a mask,
     is filled with the muted text color. -->
{#snippet mark(logo: Logo)}
	{#if monochrome}
		<span role="img" aria-label={logo.alt} class="relative block max-w-full">
			<img src={logo.src} alt="" class="invisible block h-8 w-auto max-w-full object-contain" />
			<span
				class="absolute inset-0 bg-muted-foreground transition-colors duration-200 ease-glass group-hover/logo:bg-foreground"
				style="mask: url('{logo.src}') center / contain no-repeat"
			></span>
		</span>
	{:else}
		<img src={logo.src} alt={logo.alt} class="block h-8 w-auto max-w-full object-contain" />
	{/if}
{/snippet}

<!-- "Trusted by" logos, usually right under the hero. -->
<Section {id} {tone} {spacing} class={className} data-slot="logo-cloud">
	{#if eyebrow || title || description}
		<SectionHeader {eyebrow} {title} {description} centered class="mb-16" />
	{/if}
	<ul class={cn('grid place-items-center gap-x-12 gap-y-8', cols)}>
		{#each logos as logo, i (i)}
			<!-- 32px tall; a logo wider than its column shrinks to fit. -->
			<li class="flex max-w-full min-w-0 justify-center">
				{#if item}
					{@render item(logo)}
				{:else if logo.href}
					<!-- A Link, with no text to underline: the logo darkens on hover instead. -->
					<Link href={logo.href} class="group/logo block max-w-full">{@render mark(logo)}</Link>
				{:else}
					{@render mark(logo)}
				{/if}
			</li>
		{/each}
	</ul>
</Section>
