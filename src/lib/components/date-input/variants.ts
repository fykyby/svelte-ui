// Shared by DateInput and DateRangeInput.
import { buttonVariants } from '#lib/components/button/variants.js';
import { cn } from '#lib/utils.js';

/** The field: Input's pill. Text starts 16px in; the calendar button sits 4px from the end. */
export const field =
	'flex h-10 w-full min-w-0 items-center gap-1 rounded-control glass-thin pr-1 pl-4 text-subhead pointer-coarse:text-body tabular-nums invalid-ring transition-[color,background-color,box-shadow] duration-200 ease-glass has-focus-visible:focus-ring-shown data-disabled:opacity-40';

/** One editable part (month, day, year). Separators (`literal`) are muted and not editable. */
export const segment =
	'rounded-check px-0.5 outline-none transition-colors duration-150 ease-glass focus:bg-fill-strong data-placeholder:text-muted-foreground data-[segment=literal]:px-0 data-[segment=literal]:text-muted-foreground';

/** The calendar button at the end of the field. */
export const trigger = cn(
	buttonVariants({ variant: 'ghost', size: 'icon-sm' }),
	'ml-auto text-muted-foreground data-[state=open]:bg-fill'
);

/** The calendar's panel: a popover, 12px around the month. */
export const content =
	'z-50 popover-motion rounded-panel glass-thick p-3 text-popover-foreground outline-none';

export const header = 'flex items-center justify-between pb-2';
export const navButton = cn(buttonVariants({ variant: 'ghost', size: 'icon-sm' }));
export const heading = 'text-subhead font-semibold';
export const grid = 'border-collapse select-none';
export const headCell = 'size-9 text-caption font-medium text-muted-foreground';
/**
 * A day's cell. In a range, the cells between the ends get a fill band, rounded where the range
 * (or a week) starts and ends, so the days read as one span.
 */
export const cell = cn(
	'relative p-0 text-center',
	'has-data-range-middle:bg-fill-strong has-data-highlighted:bg-fill',
	'has-data-selection-start:rounded-l-control has-data-selection-start:bg-fill-strong',
	'has-data-selection-end:rounded-r-control has-data-selection-end:bg-fill-strong',
	'first:rounded-l-control last:rounded-r-control'
);
/**
 * A day: a 36px circle. The chosen day (or range ends) is filled with primary. Today is
 * primary-colored text, except on that fill, where it is white like any chosen day.
 */
export const day = cn(
	'flex size-9 cursor-pointer items-center justify-center rounded-control text-subhead tabular-nums outline-none focus-ring transition-colors duration-150 ease-glass hover:bg-fill',
	'data-today:font-semibold data-today:not-data-selected:text-primary-text',
	'data-outside-month:text-muted-foreground data-outside-month:opacity-60',
	'data-selected:bg-primary data-selected:font-medium data-selected:text-primary-foreground data-selected:hover:bg-primary',
	'data-range-middle:data-selected:bg-transparent data-range-middle:data-selected:text-foreground data-range-middle:data-selected:hover:bg-fill data-range-middle:data-selected:data-today:text-primary-text',
	'data-disabled:pointer-events-none data-disabled:opacity-40 data-unavailable:text-muted-foreground data-unavailable:line-through'
);

/**
 * On open, focus the calendar's current day once the panel is in place. Bits UI focuses it
 * straight away, while the panel is still at the page's top-left, and the browser scrolls there.
 */
export function focusDayOnOpen(content: () => HTMLElement | null) {
	return (e: Event) => {
		e.preventDefault();
		requestAnimationFrame(() => {
			content()
				?.querySelector<HTMLElement>('[data-bits-day][tabindex="0"]')
				?.focus({ preventScroll: true });
		});
	};
}
