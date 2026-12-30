import { getContext, setContext, tick } from 'svelte';
import { prefersReducedMotion } from 'svelte/motion';
import type { Strings } from '#lib/components/strings/context.js';

const KEY = Symbol('svelte-ui-drag-drop');
const ITEM_KEY = Symbol('svelte-ui-drag-drop-item');

/** How far a mouse moves before a press becomes a drag, so clicks still work. */
const MOUSE_SLOP = 5;
/** A finger resting on an item picks it up after this long. Moving earlier scrolls the page. */
const LONG_PRESS = 250;
const TOUCH_SLOP = 10;
/** Dragging this close to an edge scrolls the page or the box under the pointer. */
const SCROLL_EDGE = 48;
const SCROLL_SPEED = 14;
/** How long items take to glide to a new place, in ms. */
export const GLIDE = 250;
/** The same curve as Svelte's flip, which moves the items. */
const GLIDE_EASING = 'cubic-bezier(0.33, 1, 0.68, 1)';

/** A finished move. Lists are given by their `name`. */
export type DragDropMove<T = unknown> = {
	item: T;
	from: string;
	/** Where the item was in its old list. */
	fromIndex: number;
	to: string;
	/** Where it is now in its new list. */
	toIndex: number;
};

/** A list an item is about to enter. Lists are given by their `name`. */
export type DragDropTarget<T = unknown> = { item: T; from: string; to: string };

/** What the group needs from a list. */
export interface DragListApi {
	readonly name: string;
	readonly label: string | undefined;
	readonly element: HTMLElement | null;
	readonly orientation: 'vertical' | 'horizontal' | 'grid';
	readonly disabled: boolean;
	items: unknown[];
	key(item: unknown): unknown;
	describe(item: unknown): string;
}

type Drag = {
	item: unknown;
	key: unknown;
	from: DragListApi;
	to: DragListApi;
	/** Its place in `to`, counted without the item itself. */
	index: number;
	keyboard: boolean;
};

type Options = {
	strings: Strings;
	canDrop(target: DragDropTarget): boolean;
	onMove(move: DragDropMove): void;
};

const isRtl = (el: Element) => getComputedStyle(el).direction === 'rtl';

/** A list's item elements, in the order they are drawn. */
const itemElements = (list: DragListApi) => [
	...(list.element?.querySelectorAll<HTMLElement>(':scope > [data-slot=drag-drop-item]') ?? [])
];

/** A list's height with its bottom margin: the room it takes in its parent. */
const outerHeight = (el: HTMLElement) =>
	el.getBoundingClientRect().height + (parseFloat(getComputedStyle(el).marginBottom) || 0);

/** Where an item is laid out in the window, whatever animation is moving it. */
function placeOf(list: DragListApi, item: HTMLElement) {
	const el = list.element!;
	const rect = el.getBoundingClientRect();
	return {
		left: rect.left + el.clientLeft - el.scrollLeft + item.offsetLeft,
		top: rect.top + el.clientTop - el.scrollTop + item.offsetTop
	};
}

/** Runs something as if the animations were over, then lets them go on. */
function atRest<R>(animations: Animation[], run: () => R): R {
	const effects = animations.map((animation) => animation.effect as KeyframeEffect);
	const targets = effects.map((effect) => effect.target);
	for (const effect of effects) effect.target = null;
	const result = run();
	effects.forEach((effect, i) => (effect.target = targets[i]));
	return result;
}

/**
 * Shared by a DragDrop.Root and its lists. While an item is dragged the lists only draw it in its
 * new place (`shown`); their `items` change once, on drop.
 */
export class DragDropState {
	root: HTMLElement | null = null;
	/** The element that explains the keys, for aria-describedby. */
	readonly hintId: string;
	drag = $state.raw<Drag | undefined>();
	/** What screen readers hear. */
	announcement = $state('');
	/** The dropped item, while its copy glides to its place. */
	#landing = $state.raw<{ list: DragListApi; key: unknown } | undefined>();
	// Only read while dragging, so it needn't be reactive.
	// eslint-disable-next-line svelte/prefer-svelte-reactivity
	#lists = new Set<DragListApi>();
	#options: Options;

	/** Listeners of the current press or drag. */
	#session: AbortController | undefined;
	#timer: ReturnType<typeof setTimeout> | undefined;
	#frame = 0;
	/** The copy that follows the pointer. */
	#copy: HTMLElement | undefined;
	/** The lists' heights before an item changed lists, until `resize` has used them. */
	#heights: Map<DragListApi, number> | undefined;
	#resizes: Animation[] = [];
	/** Where the items were before one changed lists. */
	#rects = new WeakMap<Element, DOMRect>();
	#start = { x: 0, y: 0 };
	#pointer = { x: 0, y: 0 };

	constructor(hintId: string, options: Options) {
		this.hintId = hintId;
		this.#options = options;
	}

	/** A pointer is down on an item, or dragging it. */
	get pressed() {
		return !!this.#session && !this.drag?.keyboard;
	}

	register(list: DragListApi) {
		this.#lists.add(list);
		return () => {
			this.#lists.delete(list);
			if (this.drag?.from === list || this.drag?.to === list) this.destroy();
		};
	}

	// ── What the lists draw ─────────────────────────────────────────────────────

	/** A list's items with the dragged one in its new place. */
	shown(list: DragListApi): unknown[] {
		const drag = this.drag;
		if (drag?.to !== list) return list.items;
		return insert(without(list, drag.key), drag.index, drag.item);
	}

	/** `placeholder` where the item will land, `lifted` while the keyboard moves it. */
	stateOf(list: DragListApi, item: unknown): 'placeholder' | 'lifted' | 'away' | undefined {
		const drag = this.drag;
		const key = list.key(item);
		if (drag && drag.key === key) {
			if (drag.to === list) return drag.keyboard ? 'lifted' : 'placeholder';
			// Its element stays in the old list, hidden: removing it would end a touch.
			if (drag.from === list) return 'away';
		}
		if (this.#landing?.list === list && this.#landing.key === key) return 'placeholder';
	}

	// ── Pointer ─────────────────────────────────────────────────────────────────

	press(e: PointerEvent, list: DragListApi, item: unknown, el: HTMLElement, byHandle: boolean) {
		if (this.drag) return;
		this.#land();
		this.#endSession();
		this.#start = this.#pointer = { x: e.clientX, y: e.clientY };
		const { pointerId } = e;
		const start = () => this.#startPointer(pointerId, list, item, el);
		// A handle doesn't scroll the page, so a finger on it drags right away. Elsewhere it has to
		// rest first.
		const wait = e.pointerType !== 'mouse' && !byHandle;
		if (wait) this.#timer = setTimeout(start, LONG_PRESS);

		const { signal } = (this.#session = new AbortController());
		const options = { signal, capture: true };
		const same = (e: PointerEvent) => e.pointerId === pointerId;
		window.addEventListener(
			'pointermove',
			(e) => {
				if (!same(e)) return;
				this.#pointer = { x: e.clientX, y: e.clientY };
				if (this.drag) return this.#follow();
				const moved = Math.hypot(e.clientX - this.#start.x, e.clientY - this.#start.y);
				if (wait) {
					if (moved > TOUCH_SLOP) this.#endSession();
				} else if (moved > MOUSE_SLOP) {
					start();
				}
			},
			options
		);
		window.addEventListener(
			'pointerup',
			(e) => {
				if (!same(e)) return;
				if (!this.drag) return this.#endSession();
				swallowClick();
				this.drop();
			},
			options
		);
		window.addEventListener('pointercancel', (e) => same(e) && this.cancel(), options);
		// A long press opens a menu on touch screens.
		if (wait) window.addEventListener('contextmenu', (e) => e.preventDefault(), options);
		window.addEventListener(
			'keydown',
			(e) => {
				if (e.key !== 'Escape' || !this.drag) return;
				e.preventDefault();
				e.stopPropagation();
				this.cancel();
			},
			options
		);
	}

	#startPointer(pointerId: number, list: DragListApi, item: unknown, el: HTMLElement) {
		clearTimeout(this.#timer);
		if (!el.isConnected || !this.#lift(list, item, false)) return this.#endSession();
		// The root stays in the page whatever happens to the item, and gives the cursor.
		try {
			this.root?.setPointerCapture(pointerId);
		} catch {
			// The pointer is already up.
		}
		this.#copy = this.#createCopy(el);
		this.#follow();
		this.#frame = requestAnimationFrame(this.#autoScroll);
	}

	/** Copies the item into the browser's top layer, above everything and never cut off. */
	#createCopy(el: HTMLElement) {
		const rect = el.getBoundingClientRect();
		const clone = el.cloneNode(true) as HTMLElement;
		clone.dataset.lifted = '';
		for (const node of [clone, ...clone.querySelectorAll('[id]')]) node.removeAttribute('id');
		clone.style.width = '100%';
		clone.style.height = '100%';
		clone.style.margin = '0';

		const copy = document.createElement('div');
		copy.dataset.slot = 'drag-drop-copy';
		copy.setAttribute('aria-hidden', 'true');
		copy.inert = true;
		copy.popover = 'manual';
		copy.className =
			'pointer-events-none fixed m-0 overflow-visible border-0 bg-transparent p-0 text-inherit';
		copy.style.inset = `${rect.top}px auto auto ${rect.left}px`;
		copy.style.width = `${rect.width}px`;
		copy.style.height = `${rect.height}px`;
		copy.append(clone);
		this.root?.append(copy);
		copy.showPopover?.();
		return copy;
	}

	/** Moves the copy with the pointer, and the item to the place under it. */
	#follow() {
		const drag = this.drag;
		if (!drag) return;
		const { x, y } = this.#pointer;
		if (this.#copy) {
			this.#copy.style.transform = `translate(${x - this.#start.x}px, ${y - this.#start.y}px)`;
		}
		// Outside every list, the item stays in the last one and still follows along it.
		const under = [...this.#lists].find((list) => {
			const rect = list.element?.getBoundingClientRect();
			return (
				rect &&
				x >= rect.left &&
				x <= rect.right &&
				y >= rect.top &&
				y <= rect.bottom &&
				this.#accepts(list)
			);
		});
		const to = under ?? drag.to;
		this.#move(to, this.#indexAt(to, x, y));
	}

	/** How many items come before a point. Offsets ignore running animations. */
	#indexAt(list: DragListApi, x: number, y: number) {
		const el = list.element;
		if (!el) return 0;
		const rect = el.getBoundingClientRect();
		const px = x - rect.left - el.clientLeft + el.scrollLeft;
		const py = y - rect.top - el.clientTop + el.scrollTop;
		const rtl = isRtl(el);
		const shown = this.shown(list);
		return itemElements(list).filter((item, i) => {
			if (list.key(shown[i]) === this.drag?.key) return false;
			const middle = item.offsetLeft + item.offsetWidth / 2;
			const besides = rtl ? middle > px : middle < px;
			if (list.orientation === 'horizontal') return besides;
			if (list.orientation === 'vertical') return item.offsetTop + item.offsetHeight / 2 < py;
			// Grid, in reading order: rows above, then what comes earlier in the same row.
			return item.offsetTop + item.offsetHeight < py || (item.offsetTop <= py && besides);
		}).length;
	}

	#autoScroll = () => {
		if (!this.drag || this.drag.keyboard) return;
		const { x, y } = this.#pointer;
		if (scrollAt(x, y)) this.#follow();
		this.#frame = requestAnimationFrame(this.#autoScroll);
	};

	// ── Keyboard ────────────────────────────────────────────────────────────────

	/** Space or Enter on an item or its handle picks it up. */
	onKeydown(e: KeyboardEvent, list: DragListApi, item: unknown) {
		if (e.key !== ' ' && e.key !== 'Enter') return;
		e.preventDefault();
		if (e.repeat || this.drag) return;
		this.#land();
		this.#endSession();
		if (!this.#lift(list, item, true)) return;
		const { signal } = (this.#session = new AbortController());
		window.addEventListener('keydown', (e) => this.#onDragKeydown(e), { signal, capture: true });
		window.addEventListener('pointerdown', () => this.cancel(), { signal, capture: true });
	}

	#onDragKeydown(e: KeyboardEvent) {
		const drag = this.drag;
		if (!drag) return;
		switch (e.key) {
			case ' ':
			case 'Enter':
				if (!e.repeat) this.drop();
				break;
			case 'Escape':
				this.cancel();
				break;
			case 'Tab':
				break;
			case 'ArrowUp':
			case 'ArrowDown':
			case 'ArrowLeft':
			case 'ArrowRight':
				this.#step(drag, e.key);
				break;
			default:
				return;
		}
		e.preventDefault();
		e.stopPropagation();
	}

	/** Arrows along the list move the item in it; arrows across go to the next list. */
	#step(drag: Drag, key: string) {
		const { to, index } = drag;
		const across = key === 'ArrowLeft' || key === 'ArrowRight';
		const back = key === 'ArrowUp' || key === (isRtl(this.root!) ? 'ArrowRight' : 'ArrowLeft');
		const direction = back ? -1 : 1;
		const last = without(to, drag.key).length;

		if (to.orientation === 'grid' || across === (to.orientation === 'horizontal')) {
			let by = 1;
			if (to.orientation === 'grid' && !across) {
				const rows = itemElements(to).filter((el) => el.offsetParent);
				by = rows.filter((el) => el.offsetTop === rows[0].offsetTop).length;
			}
			const next = index + direction * by;
			if (next >= 0 && next <= last) return this.#stepTo(to, next);
			if (by === 1) return;
		}

		const lists = [...this.#lists]
			.filter((list) => list.element && this.#accepts(list))
			.sort((a, b) =>
				a.element!.compareDocumentPosition(b.element!) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1
			);
		const next = lists[lists.indexOf(to) + direction];
		if (next) this.#stepTo(next, Math.min(index, without(next, drag.key).length));
	}

	#stepTo(to: DragListApi, index: number) {
		this.#move(to, index);
		this.#announce('itemMoved', to, index);
		void this.#focus(to, index);
	}

	/** Moving an element drops its focus. Scrolls to its new place, not to where it glides from. */
	async #focus(list: DragListApi, index: number) {
		await tick();
		const el = itemElements(list)[index];
		if (!el) return;
		const target = el.querySelector<HTMLElement>('[data-slot=drag-drop-handle]') ?? el;
		// It keeps its focus when only the items around it moved. Focusing it again wouldn't scroll.
		target.blur();
		atRest([...this.#resizes, ...el.getAnimations()], () => target.focus());
	}

	// ── Both ────────────────────────────────────────────────────────────────────

	#lift(list: DragListApi, item: unknown, keyboard: boolean) {
		const key = list.key(item);
		const index = list.items.findIndex((other) => list.key(other) === key);
		if (index < 0 || list.disabled) return false;
		this.drag = { item, key, from: list, to: list, index, keyboard };
		this.#announce('itemPickedUp', list, index);
		return true;
	}

	#accepts(list: DragListApi) {
		const { drag } = this;
		if (!drag) return false;
		if (list === drag.from) return true;
		return (
			!list.disabled &&
			this.#options.canDrop({ item: drag.item, from: drag.from.name, to: list.name })
		);
	}

	#move(to: DragListApi, index: number) {
		const { drag } = this;
		if (!drag || (drag.to === to && drag.index === index)) return;
		if (drag.to !== to) {
			this.#measure();
			void this.#enter(drag, to, index);
		}
		this.drag = { ...drag, to, index };
	}

	/** Notes the lists' heights and the items' places now, in the middle of an animation too. */
	#measure() {
		if (this.#heights || prefersReducedMotion.current) return;
		// eslint-disable-next-line svelte/prefer-svelte-reactivity
		this.#heights = new Map();
		for (const list of this.#lists) {
			if (list.element) this.#heights.set(list, outerHeight(list.element));
			for (const el of itemElements(list)) this.#rects.set(el, el.getBoundingClientRect());
		}
		// Only for this change: the lists animate from them right after it.
		setTimeout(() => (this.#rects = new WeakMap()));
	}

	/**
	 * Where an item was before one changed lists, if that just happened. Svelte measures the lists
	 * one by one, so the first to change has already moved the items of the next.
	 */
	rectBefore(el: Element) {
		return this.#rects.get(el);
	}

	/**
	 * Grows and shrinks the lists smoothly after an item changed lists. Call it once the page has
	 * the change. It animates the bottom margin, not the height: what is around a list follows,
	 * while its items keep their size and places.
	 */
	resize() {
		const before = this.#heights;
		this.#heights = undefined;
		if (!before) return;
		for (const animation of this.#resizes) animation.cancel();
		this.#resizes = [];
		// All measured first: columns side by side stretch to the tallest, so one changes the others.
		const changes = [...before].flatMap(([{ element }, height]) =>
			element ? [{ element, by: height - outerHeight(element) }] : []
		);
		for (const { element, by } of changes) {
			if (Math.abs(by) < 1) continue;
			const margin = parseFloat(getComputedStyle(element).marginBottom) || 0;
			this.#resizes.push(
				element.animate([{ marginBottom: `${margin + by}px`, offset: 0 }], {
					duration: GLIDE,
					easing: GLIDE_EASING
				})
			);
		}
	}

	/** Where an item will be once the lists have their final size. */
	#finalPlaceOf(list: DragListApi, el: HTMLElement) {
		return atRest(this.#resizes, () => placeOf(list, el));
	}

	/**
	 * Glides an item in from its place in another list. It is a new element there, so the list's own
	 * animation doesn't cover it. Call it before the change. Uses `translate`, which adds to that
	 * animation's `transform`.
	 */
	async #enter(drag: Drag, to: DragListApi, index: number) {
		if (prefersReducedMotion.current) return;
		const shown = this.shown(drag.to);
		const old = itemElements(drag.to)[shown.findIndex((item) => drag.to.key(item) === drag.key)];
		const start = old?.getBoundingClientRect();
		await tick();
		const el = itemElements(to)[index];
		if (!start || !el) return;
		const end = placeOf(to, el);
		el.animate(
			{ translate: [`${start.left - end.left}px ${start.top - end.top}px`, '0px 0px'] },
			{ duration: GLIDE, easing: GLIDE_EASING }
		);
	}

	drop() {
		const { drag } = this;
		if (!drag) return;
		const { item, key, from, to } = drag;
		const fromIndex = from.items.findIndex((other) => from.key(other) === key);
		// The app took the item away in the meantime.
		if (fromIndex < 0) return this.cancel();

		const rest = without(to, key);
		const toIndex = Math.min(drag.index, rest.length);
		const moved = from !== to || fromIndex !== toIndex;
		if (moved) {
			if (from !== to) from.items = without(from, key);
			to.items = insert(rest, toIndex, item);
		}
		this.#announce('itemDropped', to, toIndex);
		this.#finish(to, toIndex);
		if (moved) this.#options.onMove({ item, from: from.name, fromIndex, to: to.name, toIndex });
	}

	/** Puts the item back where it was. */
	cancel() {
		const { drag } = this;
		if (!drag) return this.#endSession();
		const { from, key, item } = drag;
		this.announcement = this.#options.strings.itemReturned(from.describe(item));
		this.#finish(
			from,
			from.items.findIndex((other) => from.key(other) === key)
		);
	}

	#finish(list: DragListApi, index: number) {
		const { drag } = this;
		this.#endSession();
		if (drag && drag.to !== list && index >= 0) {
			this.#measure();
			void this.#enter(drag, list, index);
		}
		this.drag = undefined;
		if (!drag) return;
		if (drag.keyboard) void this.#focus(list, index);
		else void this.#glide(list, drag.key, index);
	}

	/** The copy glides from the pointer to the item's place, then the item itself shows. */
	async #glide(list: DragListApi, key: unknown, index: number) {
		const copy = this.#copy;
		if (!copy) return;
		if (index < 0 || prefersReducedMotion.current) return this.#land();
		this.#landing = { list, key };
		await tick();
		if (this.#copy !== copy) return;
		const el = itemElements(list)[index];
		if (!el) return this.#land();
		const target = this.#finalPlaceOf(list, el);
		const { x, y } = this.#pointer;
		const now = copy.getBoundingClientRect();
		const dx = x - this.#start.x + target.left - now.left;
		const dy = y - this.#start.y + target.top - now.top;
		copy.classList.add('transition-transform', 'duration-300', 'ease-glass');
		copy.style.transform = `translate(${dx}px, ${dy}px)`;
		await Promise.allSettled(copy.getAnimations().map((animation) => animation.finished));
		if (this.#copy === copy) this.#land();
	}

	/** Removes the copy. */
	#land() {
		this.#copy?.remove();
		this.#copy = undefined;
		this.#landing = undefined;
	}

	#endSession() {
		clearTimeout(this.#timer);
		cancelAnimationFrame(this.#frame);
		this.#session?.abort();
		this.#session = undefined;
	}

	/** Stops everything at once, when the lists leave the page. */
	destroy() {
		this.#endSession();
		this.drag = undefined;
		this.#land();
	}

	#announce(key: 'itemPickedUp' | 'itemMoved' | 'itemDropped', list: DragListApi, index: number) {
		const { drag } = this;
		if (!drag) return;
		this.announcement = this.#options.strings[key](
			drag.from.describe(drag.item),
			index + 1,
			without(list, drag.key).length + 1,
			list.label
		);
	}
}

const without = (list: DragListApi, key: unknown) =>
	list.items.filter((item) => list.key(item) !== key);

const insert = (items: unknown[], index: number, item: unknown) => [
	...items.slice(0, index),
	item,
	...items.slice(index)
];

/** Letting go of a drag isn't a click on what is under it. */
function swallowClick() {
	const stop = (e: Event) => {
		e.preventDefault();
		e.stopPropagation();
	};
	window.addEventListener('click', stop, { capture: true, once: true });
	setTimeout(() => window.removeEventListener('click', stop, { capture: true }));
}

/** Scrolls the innermost box, or the page, whose edge is near the point. True if it moved. */
function scrollAt(x: number, y: number) {
	const page = document.scrollingElement;
	const speed = (at: number, start: number, end: number) => {
		if (at < start + SCROLL_EDGE) return -Math.min(1, (start + SCROLL_EDGE - at) / SCROLL_EDGE);
		if (at > end - SCROLL_EDGE) return Math.min(1, (at - end + SCROLL_EDGE) / SCROLL_EDGE);
		return 0;
	};
	let el: Element | null = document.elementFromPoint(x, y) ?? page;
	for (; el; el = el.parentElement) {
		const isPage = el === page;
		const { overflowX, overflowY } = getComputedStyle(el);
		const scrolls = (overflow: string) => isPage || overflow === 'auto' || overflow === 'scroll';
		const rect = isPage
			? { left: 0, top: 0, right: innerWidth, bottom: innerHeight }
			: el.getBoundingClientRect();
		const { scrollLeft, scrollTop } = el;
		// Instant, also on pages that scroll smoothly.
		el.scrollBy({
			left: scrolls(overflowX) ? speed(x, rect.left, rect.right) * SCROLL_SPEED : 0,
			top: scrolls(overflowY) ? speed(y, rect.top, rect.bottom) * SCROLL_SPEED : 0,
			behavior: 'instant'
		});
		if (el.scrollLeft !== scrollLeft || el.scrollTop !== scrollTop) return true;
	}
	return false;
}

export function setDragDrop(state: DragDropState) {
	return setContext(KEY, state);
}

export function useDragDrop(): DragDropState {
	const state = getContext<DragDropState | undefined>(KEY);
	if (!state) throw new Error('DragDrop.List must be inside <DragDrop.Root>.');
	return state;
}

/** What a handle needs from the item it is in. */
export interface DragItemApi {
	readonly label: string;
	readonly disabled: boolean;
	readonly hintId: string;
	onKeydown(e: KeyboardEvent): void;
	/** Tells the list it has handles, so items are dragged only by them. */
	addHandle(): () => void;
}

/** What a list gives each item. */
export interface DragListItemApi extends DragItemApi {
	/** Tells the list an item is in the page, after its handles have reported. */
	addItem(): () => void;
}

export function setDragItem(item: DragItemApi) {
	setContext(ITEM_KEY, item);
}

export function useDragItem(): DragItemApi {
	const item = getContext<DragItemApi | undefined>(ITEM_KEY);
	if (!item) throw new Error('DragDrop.Handle must be inside the item of a <DragDrop.List>.');
	return item;
}
