import Root from './carousel.svelte';
import Content from './carousel-content.svelte';
import Item from './carousel-item.svelte';
import Previous from './carousel-previous.svelte';
import Next from './carousel-next.svelte';
import Dots from './carousel-dots.svelte';

export type { CarouselOrientation } from './context.svelte.js';
export type { EmblaCarouselType as CarouselApi } from 'embla-carousel';

export {
	Root,
	Content,
	Item,
	Previous,
	Next,
	Dots,
	//
	Root as Carousel,
	Content as CarouselContent,
	Item as CarouselItem,
	Previous as CarouselPrevious,
	Next as CarouselNext,
	Dots as CarouselDots
};
