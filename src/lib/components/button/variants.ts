// Button styles live in a plain TS module so other components can reuse them with full types.
import type { VariantProps } from 'tailwind-variants';
import { tv } from '#lib/utils.js';

export const buttonVariants = tv({
	base: "group/button focus-ring invalid-ring inline-flex shrink-0 items-center justify-center gap-2 rounded-control text-subhead font-medium whitespace-nowrap select-none transition-[color,background-color,text-decoration-color,box-shadow,transform,scale,translate,opacity,filter] duration-200 ease-glass active:scale-[0.97] disabled:pointer-events-none disabled:opacity-40 aria-disabled:pointer-events-none aria-disabled:opacity-40 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
	variants: {
		variant: {
			default: 'bg-primary text-primary-foreground raised hover:brightness-110',
			secondary:
				'bg-secondary text-secondary-foreground raised [--tint-base:var(--secondary)] hover:tint aria-expanded:tint',
			// Raised like the others, on a transparent background: a stronger border that darkens on hover,
			// plus the ghost hover fill.
			outline:
				'text-foreground raised [--raised-edge:color-mix(in_oklch,var(--foreground)_18%,transparent)] hover:bg-fill aria-expanded:bg-fill hover:[--raised-edge:color-mix(in_oklch,var(--foreground)_40%,transparent)] aria-expanded:[--raised-edge:color-mix(in_oklch,var(--foreground)_40%,transparent)]',
			ghost: 'text-foreground hover:bg-fill aria-expanded:bg-fill',
			destructive: 'bg-destructive/12 text-destructive-text raised hover:bg-destructive/18',
			link: 'text-primary-text underline decoration-primary/35 decoration-1 underline-offset-[0.2em] hover:decoration-primary active:scale-100'
		},
		size: {
			default: 'h-10 px-5 has-data-[icon=inline-end]:pr-4 has-data-[icon=inline-start]:pl-4',
			xs: "h-7 gap-1 px-3 text-caption [&_svg:not([class*='size-'])]:size-3",
			sm: 'h-8 gap-1.5 px-4 text-footnote has-data-[icon=inline-end]:pr-3 has-data-[icon=inline-start]:pl-3',
			lg: 'h-12 px-7 text-callout has-data-[icon=inline-end]:pr-6 has-data-[icon=inline-start]:pl-6',
			icon: 'size-10',
			'icon-xs': "size-7 [&_svg:not([class*='size-'])]:size-3",
			'icon-sm': 'size-8',
			'icon-lg': 'size-12'
		}
	},
	defaultVariants: {
		variant: 'default',
		size: 'default'
	}
});

export type ButtonVariant = VariantProps<typeof buttonVariants>['variant'];
export type ButtonSize = VariantProps<typeof buttonVariants>['size'];
