<script lang="ts" module>
	import type { ImageSource } from '#lib/internal/image.js';

	export type GalleryImage = {
		/**
		 * Shown whole in the viewer. An image URL, or an object with `src`, `srcset`, `sizes` and
		 * so on.
		 */
		src: ImageSource;
		/** Describes the image. Required: a gallery's images are its content. */
		alt: string;
		/** A smaller image for the grid, a URL or an object. Loads lazily. Defaults to `src`. */
		thumbnail?: ImageSource;
		/** Shown under the image in the viewer. */
		caption?: string;
	};
</script>

<script lang="ts">
	import type { Snippet } from 'svelte';
	import Section from '../section/section.svelte';
	import type { SectionSpacing } from '../section/types.js';
	import SectionHeader from '../section/section-header.svelte';
	import * as Dialog from '#lib/components/dialog/index.js';
	import * as Carousel from '#lib/components/carousel/index.js';
	import Image from '#lib/internal/image.svelte';
	import { cn, type Content } from '#lib/utils.js';
	import { useStrings } from '#lib/components/strings/context.js';

	type Props = {
		eyebrow?: Content;
		title?: Content;
		description?: Content;
		images: GalleryImage[];
		tone?: 'default' | 'inverted';
		/** Space above and below: `compact` is about half. */
		spacing?: SectionSpacing;
		/** Override what a thumbnail shows. It stays the button that opens the viewer. */
		item?: Snippet<[GalleryImage]>;
		/** The section's id, to link to it: `#gallery`. */
		id?: string;
		class?: string;
	};

	let {
		eyebrow,
		title,
		description,
		images,
		tone,
		spacing,
		item,
		id,
		class: className
	}: Props = $props();

	const strings = useStrings();

	const hasHeader = $derived(!!(eyebrow || title || description));

	let open = $state(false);
	// The image the viewer opens on, and the one it shows now.
	let start = $state(0);
	let current = $state(0);
	let api = $state<Carousel.CarouselApi>();

	$effect(() => {
		if (!api) return;
		const instance = api;
		const sync = () => (current = instance.selectedScrollSnap());
		sync();
		instance.on('select', sync);
		return () => {
			instance.off('select', sync);
		};
	});

	function show(index: number) {
		start = index;
		current = index;
		open = true;
	}

	// Arrow keys move between images wherever focus is in the viewer, the close button included.
	// Inside the carousel its own handler has already moved it.
	function onkeydown(e: KeyboardEvent) {
		if (e.defaultPrevented) return;
		if (e.key === 'ArrowLeft') api?.scrollPrev();
		else if (e.key === 'ArrowRight') api?.scrollNext();
		else return;
		e.preventDefault();
	}

	// An image inside the padded dialog nests its corners: the dialog's radius minus the padding.
	const nested = 'rounded-[calc(var(--radius-dialog)-var(--card-padding))]';
</script>

<Section {id} {tone} {spacing} class={className} data-slot="gallery">
	{#if hasHeader}<SectionHeader {eyebrow} {title} {description} centered class="mb-16" />{/if}
	<!-- Thumbnails are 24px apart, like a grid of cards. -->
	<ul class="grid grid-cols-2 gap-6 lg:grid-cols-3">
		{#each images as image, i (i)}
			<li>
				<button
					type="button"
					aria-haspopup="dialog"
					class="relative block w-full overflow-hidden rounded-card focus-ring transition-transform duration-200 ease-glass after:absolute after:inset-0 after:transition-colors after:duration-200 hover:after:tint active:scale-[0.97]"
					onclick={() => show(i)}
				>
					{#if item}
						{@render item(image)}
					{:else}
						<Image
							source={image.thumbnail ?? image.src}
							alt={image.alt}
							class="aspect-3/2 w-full bg-fill object-cover"
						/>
					{/if}
				</button>
			</li>
		{/each}
	</ul>
</Section>

<!-- The viewer: every image on a carousel, opened on the one clicked. Its width keeps a 3:2 image
     and the rows around it (title, caption and arrows, padding and gaps: 13rem) inside the
     window. Images show whole on that 3:2 stage. Closing returns focus to the thumbnail.
     preventOverflowTextSelection off: by default every press in a dialog sets user-select on
     <body> and back, restyling the whole page twice, which froze a slide mid-way on a long page.
     The viewer has no text worth dragging a selection out of. -->
<Dialog.Root bind:open>
	<Dialog.Content
		class="sm:max-w-[min(var(--container-max),calc((100svh-13rem)*3/2))]"
		preventOverflowTextSelection={false}
		{onkeydown}
	>
		<Carousel.Root
			bind:api
			opts={{ startIndex: start }}
			aria-label={strings.images}
			class="grid gap-(--card-padding)"
		>
			<Dialog.Header>
				<Dialog.Title class="tabular-nums">
					{strings.imageOf(current + 1, images.length)}
				</Dialog.Title>
				<Dialog.Description class="sr-only">
					{strings.galleryHint}
				</Dialog.Description>
			</Dialog.Header>
			<Carousel.Content>
				{#each images as image, i (i)}
					<Carousel.Item>
						<!-- Not lazy: the next image is ready before you move to it. -->
						<Image
							source={image.src}
							loading="eager"
							alt={image.alt}
							class={cn('aspect-3/2 w-full bg-fill object-contain', nested)}
						/>
					</Carousel.Item>
				{/each}
			</Carousel.Content>
			<div class="flex items-center gap-4">
				{#if images[current]?.caption}
					<p class="text-subhead text-muted-foreground">{images[current].caption}</p>
				{/if}
				<div class="ml-auto flex gap-2">
					<Carousel.Previous aria-label={strings.previousImage} />
					<Carousel.Next aria-label={strings.nextImage} />
				</div>
			</div>
		</Carousel.Root>
	</Dialog.Content>
</Dialog.Root>
