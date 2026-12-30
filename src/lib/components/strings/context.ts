import { getContext, setContext } from 'svelte';

const KEY = Symbol('svelte-ui-strings');

/** Every piece of text the kit writes itself, in English. */
export const defaultStrings = {
	// Shared
	close: 'Close',
	loading: 'Loading',
	previousPage: 'Previous page',
	nextPage: 'Next page',
	pageOf: (page: number, total: number) => `Page ${page} of ${total}`,
	search: 'Search…',

	// Banner, Breadcrumb, Combobox, Command, Copy button
	dismiss: 'Dismiss',
	breadcrumb: 'Breadcrumb',
	morePages: 'More pages',
	copy: 'Copy',
	copied: 'Copied',
	showOptions: 'Show options',
	commandMenu: 'Command menu',

	// Carousel
	slides: 'Slides',
	previousSlide: 'Previous slide',
	nextSlide: 'Next slide',
	goToSlide: (slide: number) => `Go to slide ${slide}`,

	// Data table
	noResults: 'No results.',
	rowCount: (count: number) => (count === 1 ? '1 row' : `${count} rows`),
	selectedCount: (selected: number, count: number) =>
		`${selected} of ${count === 1 ? '1 row' : `${count} rows`} selected`,
	selectAll: 'Select all rows',
	selectRow: 'Select row',

	// Date input
	openCalendar: 'Open calendar',
	previousMonth: 'Previous month',
	nextMonth: 'Next month',

	// Drag and drop
	dragItem: (item: string) => `Move ${item}`,
	draggable: 'Draggable',
	dragHint: 'Press Space to pick up, the arrow keys to move, Space to drop, or Escape to cancel.',
	itemNumber: (position: number) => `item ${position}`,
	itemPickedUp: (item: string, position: number, total: number, list?: string) =>
		`Picked up ${item}. Position ${position} of ${total}${list ? ` in ${list}` : ''}.`,
	itemMoved: (item: string, position: number, total: number, list?: string) =>
		`${item} moved to position ${position} of ${total}${list ? ` in ${list}` : ''}.`,
	itemDropped: (item: string, position: number, total: number, list?: string) =>
		`${item} dropped at position ${position} of ${total}${list ? ` in ${list}` : ''}.`,
	itemReturned: (item: string) => `${item} put back where it was.`,

	// File upload
	dropFiles: 'Drop files here, or click to choose',
	chosenFiles: 'Chosen files',
	removeFile: (name: string) => `Remove ${name}`,

	// Header, Navigation menu, Sidebar
	mainNavigation: 'Main',
	openMenu: 'Open menu',
	closeMenu: 'Close menu',
	sidebar: 'Sidebar',
	toggleSidebar: 'Toggle sidebar',
	closeSidebar: 'Close sidebar',

	// Pagination
	pagination: 'Pagination',
	previous: 'Previous',
	next: 'Next',
	page: (page: number) => `Page ${page}`,

	// QR code
	qrCode: 'QR code',

	// Tags input
	removeTag: (tag: string) => `Remove ${tag}`,
	tagAdded: (tag: string) => `Added ${tag}`,
	tagRemoved: (tag: string) => `Removed ${tag}`,

	// Theme toggle
	toggleTheme: 'Toggle dark mode',

	// Sections
	feature: 'Feature',
	included: 'Included',
	notIncluded: 'Not included',
	learnMore: 'Learn more',
	footer: 'Footer',
	images: 'Images',
	imageOf: (image: number, total: number) => `${image} of ${total}`,
	galleryHint: 'Use the arrow keys to move between images.',
	previousImage: 'Previous image',
	nextImage: 'Next image',
	emailLabel: 'Email address',
	emailPlaceholder: 'Enter your email',
	subscribe: 'Subscribe',
	rating: (stars: number) => `${stars} out of 5 stars`
};

export type Strings = typeof defaultStrings;

/** The text to use here: the nearest Strings.Provider's, or English. */
export function useStrings(): Strings {
	return getContext<Strings | undefined>(KEY) ?? defaultStrings;
}

/** Provide text to everything below. Anything left out comes from the provider above, or English. */
export function provideStrings(strings: () => Partial<Strings>) {
	const parent = useStrings();
	setContext(
		KEY,
		// Looks each one up when it's read, so changing language updates the page.
		new Proxy(parent, {
			get: (target, key) => strings()[key as keyof Strings] ?? target[key as keyof Strings]
		})
	);
}
