<script lang="ts">
	import type { ImageAttributes, ImageSource } from './image.js';

	let {
		source,
		alt,
		loading = 'lazy',
		class: className
	}: {
		source: ImageSource;
		alt: string;
		/** Used unless the source sets its own. */
		loading?: ImageAttributes['loading'];
		class?: string;
	} = $props();

	const image = $derived<ImageAttributes>(typeof source === 'string' ? { src: source } : source);
</script>

<!-- An image a section draws from its data. Lazy by default: the browser loads it as it nears the
     screen. The attributes are written out because Svelte adds inline onload and onerror handlers
     to a spread <img>, which a strict Content Security Policy blocks. `loading` comes before
     `src`, so it is set before the browser starts loading. -->
<img
	loading={image.loading ?? loading}
	fetchpriority={image.fetchpriority}
	decoding={image.decoding}
	sizes={image.sizes}
	srcset={image.srcset}
	src={image.src}
	width={image.width}
	height={image.height}
	{alt}
	class={className}
/>
