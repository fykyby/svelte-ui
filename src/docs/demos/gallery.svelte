<script lang="ts">
	import { Gallery, type GalleryImage } from '#lib';

	const images: GalleryImage[] = [
		{
			src: '/demo/post-1.svg',
			alt: 'Deep blue gradient with a pale circle and a tilted glass panel',
			caption: 'Tide, 2026. Giclée print, 60 × 40 cm.'
		},
		{
			src: '/demo/post-2.svg',
			alt: 'Green gradient with soft overlapping shapes',
			caption: 'Canopy, 2026. Giclée print, 60 × 40 cm.'
		},
		{
			src: '/demo/post-3.svg',
			alt: 'Orange gradient with a tilted card and two circles',
			caption: 'Ember, 2025. Giclée print, 60 × 40 cm.'
		},
		{
			src: '/demo/post-4.svg',
			alt: 'Purple gradient with three rising bars and a circle',
			caption: 'Ascent, 2025. Giclée print, 60 × 40 cm.'
		},
		{
			src: '/demo/post-5.svg',
			alt: 'Rose gradient with a page of lines and a circle',
			caption: 'Letters, 2025. Giclée print, 60 × 40 cm.'
		},
		{
			src: '/demo/post-6.svg',
			alt: 'Teal gradient with two waves and a pale sun',
			caption: 'Swell, 2024. Giclée print, 60 × 40 cm.'
		}
	];
</script>

<Gallery.Root
	eyebrow="Portfolio"
	title="Recent work"
	description="Prints from the last three years. Click one to see it larger."
	{images}
/>
