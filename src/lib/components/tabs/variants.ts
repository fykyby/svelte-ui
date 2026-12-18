import type { VariantProps } from 'tailwind-variants';
import { tv } from '#lib/utils.js';

// A row with more tabs than fit scrolls sideways (with a native scrollbar) instead of
// overflowing its container; safe centering keeps the first tab reachable when it does. Only then:
// a scrolling box clips, and the sliding pill's spring would poke past the edge and flash a scrollbar.
// The list sets data-overflowing when its tabs don't fit.
export const tabsListVariants = tv({
	base: 'group/tabs-list relative isolate inline-flex w-fit max-w-full items-center justify-center-safe text-muted-foreground group-data-horizontal/tabs:data-overflowing:overflow-x-auto group-data-vertical/tabs:h-fit group-data-vertical/tabs:flex-col group-data-vertical/tabs:items-stretch',
	variants: {
		variant: {
			/** Segmented control: a glass track with a sliding pill. */
			default: 'glass-thin gap-0.5 rounded-control p-1 group-data-horizontal/tabs:h-10',
			/** Underline tabs: a sliding bar under the active tab. */
			line: 'gap-1 border-b border-border pb-px group-data-horizontal/tabs:h-10'
		}
	},
	defaultVariants: {
		variant: 'default'
	}
});

export type TabsListVariant = VariantProps<typeof tabsListVariants>['variant'];

/** Look of the active pill. Shared with the trigger's no-JS fallback so both match. */
export const tabsPillClass =
	'bg-white dark:bg-white/15 shadow-[inset_0_1px_0_0_var(--glass-highlight),0_0_0_1px_var(--glass-edge),var(--elevation-sm)]';
