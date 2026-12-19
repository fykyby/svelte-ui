import { getContext, setContext } from 'svelte';
import { MediaQuery } from 'svelte/reactivity';
import type { EmblaCarouselType, EmblaOptionsType, EmblaPluginType } from 'embla-carousel';

const KEY = Symbol('svelte-ui-carousel');

export type CarouselOrientation = 'horizontal' | 'vertical';

/** What Carousel.Root was given, read live so changes reach Content. */
export type CarouselConfig = {
	orientation: CarouselOrientation;
	options: EmblaOptionsType;
	plugins: EmblaPluginType[];
};

/** Shared by the carousel parts: the Embla instance and what the controls show. */
export class CarouselState {
	api = $state<EmblaCarouselType | undefined>();
	canScrollPrev = $state(false);
	canScrollNext = $state(false);
	selectedIndex = $state(0);
	/** One per stop. With several slides in view, fewer than the slides. */
	scrollSnaps = $state<number[]>([]);
	#config: () => CarouselConfig;
	// With reduced motion, buttons and keys jump to the slide instead of sliding there.
	#reducedMotion = new MediaQuery('prefers-reduced-motion: reduce');

	constructor(config: () => CarouselConfig) {
		this.#config = config;
	}

	get orientation() {
		return this.#config().orientation;
	}
	get options() {
		return this.#config().options;
	}
	get plugins() {
		return this.#config().plugins;
	}

	/** Reads Embla's state after init, a resize or a move. */
	sync = (api: EmblaCarouselType) => {
		this.canScrollPrev = api.canScrollPrev();
		this.canScrollNext = api.canScrollNext();
		this.selectedIndex = api.selectedScrollSnap();
		this.scrollSnaps = api.scrollSnapList();
		// Screen readers announce each slide's place: "2 of 5".
		const slides = api.slideNodes();
		slides.forEach((slide, i) => slide.setAttribute('aria-label', `${i + 1} of ${slides.length}`));
	};

	scrollPrev = () => this.api?.scrollPrev(this.#reducedMotion.current);
	scrollNext = () => this.api?.scrollNext(this.#reducedMotion.current);
	scrollTo = (index: number) => this.api?.scrollTo(index, this.#reducedMotion.current);
}

export function setCarousel(state: CarouselState) {
	return setContext(KEY, state);
}

export function useCarousel() {
	const state = getContext<CarouselState | undefined>(KEY);
	if (!state) throw new Error('Carousel parts must be used inside Carousel.Root.');
	return state;
}
