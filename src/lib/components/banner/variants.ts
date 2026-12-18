import { tv } from '#lib/utils.js';

export const bannerVariants = tv({
	base: 'flex w-full items-center gap-3 text-subhead text-foreground',
	variants: {
		variant: {
			// Docked to the window's edge, like a docked Header: no floating edge, a hairline below.
			bar: 'border-b border-glass-edge glass glass-docked px-3 py-2',
			// A glass panel like Alert, at most the reading width.
			floating: 'mx-auto max-w-(--reading-width) rounded-card glass p-(--panel-padding)'
		}
	},
	defaultVariants: {
		variant: 'bar'
	}
});
