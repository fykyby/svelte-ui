import { cn } from '#lib/utils.js';

type Rect = { x: number; y: number; w: number; h: number };

/** Look of the chosen item's pill in Tabs and Toggle group. */
export const pillClass =
	'bg-white dark:bg-white/15 shadow-[inset_0_1px_0_0_var(--glass-highlight),0_0_0_1px_var(--glass-edge),var(--elevation-sm)]';

/**
 * Follows the active item in a row, so one pill can slide between items (Tabs, Toggle group).
 * Create it while the component initializes. `list` and `item` are selectors for the row and its
 * items, `active` for the item the pill sits on; items of a row nested inside are left out.
 */
export class SlidingPill {
	/** Where the active item is, once measured. Null while nothing is active. */
	rect = $state.raw<Rect | null>(null);
	/** The items are wider than the room the row has. */
	overflowing = $state(false);
	// Only animate after the first measurement, so the pill doesn't slide in on page load.
	#animate = $state(false);

	constructor(root: () => HTMLElement | null, list: string, item: string, active: string) {
		$effect(() => {
			const el = root();
			if (!el) {
				this.rect = null;
				return;
			}

			const measure = () => {
				const items = [...el.querySelectorAll<HTMLElement>(item)].filter(
					(i) => i.closest(list) === el
				);
				// Measured from the items, not scrollWidth, which also counts the pill mid-slide.
				const end = Math.max(0, ...items.map((i) => i.offsetLeft + i.offsetWidth));
				this.overflowing = end + parseFloat(getComputedStyle(el).paddingRight) > el.clientWidth + 1;

				const current = items.find((i) => i.matches(active));
				this.rect = current
					? {
							x: current.offsetLeft,
							y: current.offsetTop,
							w: current.offsetWidth,
							h: current.offsetHeight
						}
					: null;
			};
			measure();

			const mutations = new MutationObserver(measure);
			mutations.observe(el, {
				subtree: true,
				childList: true,
				attributes: true,
				attributeFilter: ['data-state']
			});
			const resize = new ResizeObserver(measure);
			resize.observe(el);
			for (const child of el.children) resize.observe(child);

			const frame = requestAnimationFrame(() =>
				requestAnimationFrame(() => (this.#animate = true))
			);
			return () => {
				mutations.disconnect();
				resize.disconnect();
				cancelAnimationFrame(frame);
			};
		});
	}

	/** Places a pill of the active item's size at `top: 0; left: 0`. */
	get style() {
		const r = this.rect;
		return r ? `translate: ${r.x}px ${r.y}px; width: ${r.w}px; height: ${r.h}px;` : '';
	}

	get motionClass() {
		// In a scrolling row the spring's overshoot would be clipped at the edge, so glide instead.
		return (
			this.#animate &&
			cn(
				'transition-[translate,width,height] duration-500',
				this.overflowing ? 'ease-glass' : 'ease-spring'
			)
		);
	}
}
