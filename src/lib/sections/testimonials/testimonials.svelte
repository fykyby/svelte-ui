<script lang="ts" module>
	export type Testimonial = {
		/** The quote, without quotation marks: they are added. */
		quote: string;
		name?: string;
		/** Job title, company or handle, under the name. */
		role?: string;
		/** Photo URL. Without one, no avatar is shown. */
		avatar?: string;
		/** Stars out of 5, shown above the quote. */
		rating?: number;
	};
</script>

<script lang="ts">
	import type { Snippet } from 'svelte';
	import StarIcon from '@lucide/svelte/icons/star';
	import Section from '../section/section.svelte';
	import type { SectionSpacing } from '../section/types.js';
	import SectionHeader from '../section/section-header.svelte';
	import Person from '#lib/internal/person.svelte';
	import { cn, type Content } from '#lib/utils.js';
	import { useStrings } from '#lib/components/strings/context.js';

	type Props = {
		/**
		 * The layout. `grid`: quotes side by side, up to three a row. `single`: one large quote
		 * per row, centered, for a testimonial that carries the section on its own.
		 */
		variant?: 'grid' | 'single';
		/** Put each testimonial on a glass card. */
		card?: boolean;
		eyebrow?: Content;
		title?: Content;
		description?: Content;
		testimonials: Testimonial[];
		tone?: 'default' | 'inverted';
		/** Space above and below: `compact` is about half. */
		spacing?: SectionSpacing;
		/** Override how a single testimonial is rendered. */
		item?: Snippet<[Testimonial]>;
		/** The section's id, to link to it: `#testimonials`. */
		id?: string;
		class?: string;
	};

	let {
		variant = 'grid',
		card = false,
		eyebrow,
		title,
		description,
		testimonials,
		tone,
		spacing,
		item,
		id,
		class: className
	}: Props = $props();

	const strings = useStrings();

	const single = $derived(variant === 'single');
	const hasHeader = $derived(!!(eyebrow || title || description));
	// The single layout and a lone quote are one centered column at the reading width; more quotes
	// fill the container.
	const reading = 'mx-auto w-full max-w-(--reading-width)';
	const cols = $derived(
		single
			? reading
			: [reading, 'sm:grid-cols-2', 'sm:grid-cols-2 lg:grid-cols-3'][
					Math.min(testimonials.length, 3) - 1
				]
	);
</script>

<Section {id} {tone} {spacing} class={className} data-slot="testimonials" data-variant={variant}>
	{#if hasHeader}<SectionHeader {eyebrow} {title} {description} centered class="mb-16" />{/if}
	<div class={cn('grid', card ? 'gap-6' : 'gap-12', cols)}>
		{#each testimonials as testimonial, i (i)}
			{#if item}
				{@render item(testimonial)}
			{:else}
				<figure
					class={cn(
						'flex flex-col gap-6',
						single && 'items-center text-center',
						card && 'rounded-card glass p-(--card-padding)'
					)}
				>
					{#if testimonial.rating}
						{@const rating = Math.round(Math.min(Math.max(testimonial.rating, 0), 5))}
						<div
							class="flex gap-1 text-primary-text"
							role="img"
							aria-label={strings.rating(rating)}
						>
							{#each { length: 5 }, star (star)}
								<StarIcon class={cn('size-5', star < rating ? 'fill-current' : 'opacity-25')} />
							{/each}
						</div>
					{/if}
					<blockquote class={cn(single ? 'text-title-3' : 'text-body', 'text-foreground')}>
						<p>“{testimonial.quote}”</p>
					</blockquote>
					<!-- Pinned to the bottom, so authors line up across cards of different lengths. -->
					{#if testimonial.name || testimonial.role || testimonial.avatar}
						<figcaption class="mt-auto">
							<Person name={testimonial.name} role={testimonial.role} avatar={testimonial.avatar} />
						</figcaption>
					{/if}
				</figure>
			{/if}
		{/each}
	</div>
</Section>
