// Alert styles live in a plain TS module so toasts can reuse them with full types.
import type { VariantProps } from 'tailwind-variants';
import { tv } from '#lib/utils.js';

/** Status colors shared by alerts and toasts: a tinted surface, a tinted edge and a colored icon. */
export const tones = {
	info: '[--tone:var(--primary)] [--tone-mix:10%] [--tone-edge:35%]',
	success: '[--tone:var(--success)] [--tone-mix:10%] [--tone-edge:35%]',
	warning: '[--tone:var(--warning)] [--tone-mix:12%] [--tone-edge:40%]',
	destructive: '[--tone:var(--destructive)] [--tone-mix:10%] [--tone-edge:35%]'
} as const;

export const alertVariants = tv({
	base: "group/alert glass relative grid w-full gap-1 rounded-card p-(--panel-padding) text-left text-subhead has-data-[slot=alert-action]:relative has-data-[slot=alert-action]:pr-18 has-[>svg]:grid-cols-[auto_1fr] has-[>svg]:gap-x-3 *:[svg]:row-span-2 *:[svg]:translate-y-0.5 *:[svg]:text-(--tone,var(--foreground)) *:[svg:not([class*='size-'])]:size-4",
	variants: {
		variant: {
			default: 'text-foreground',
			info: `text-foreground ${tones.info}`,
			success: `text-foreground ${tones.success}`,
			warning: `text-foreground ${tones.warning}`,
			destructive: `text-foreground ${tones.destructive}`
		}
	},
	defaultVariants: {
		variant: 'default'
	}
});

export type AlertVariant = VariantProps<typeof alertVariants>['variant'];
