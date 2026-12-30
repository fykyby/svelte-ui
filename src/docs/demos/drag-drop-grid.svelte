<script lang="ts">
	import { DragDrop } from '#lib';

	type Photo = { src: string; alt: string };

	let photos = $state<Photo[]>([
		{ src: '/demo/post-1.svg', alt: 'Cover' },
		{ src: '/demo/post-2.svg', alt: 'Workspace' },
		{ src: '/demo/post-3.svg', alt: 'Team' },
		{ src: '/demo/post-4.svg', alt: 'Product' },
		{ src: '/demo/post-5.svg', alt: 'Event' },
		{ src: '/demo/post-6.svg', alt: 'Office' }
	]);
</script>

<DragDrop.Root class="w-full max-w-lg">
	<DragDrop.List
		bind:items={photos}
		getKey={(photo: Photo) => photo.src}
		getLabel={(photo: Photo) => photo.alt}
		aria-label="Photos"
		orientation="grid"
		class="grid-cols-2 sm:grid-cols-3"
		itemClass="overflow-hidden rounded-card data-lifted:shadow-lg"
	>
		{#snippet item(photo: Photo)}
			<img src={photo.src} alt={photo.alt} class="aspect-3/2 w-full object-cover" />
		{/snippet}
	</DragDrop.List>
</DragDrop.Root>
