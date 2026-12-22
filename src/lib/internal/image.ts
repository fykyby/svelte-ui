import type { HTMLImgAttributes } from 'svelte/elements';

/** An image with more than a URL, e.g. several sizes. `alt` has its own field beside it. */
export type ImageAttributes = Pick<
	HTMLImgAttributes,
	'srcset' | 'sizes' | 'width' | 'height' | 'loading' | 'fetchpriority' | 'decoding'
> & { src: string };

/** An image URL, or an object with the URL and `srcset`, `sizes`, `loading` and so on. */
export type ImageSource = string | ImageAttributes;
