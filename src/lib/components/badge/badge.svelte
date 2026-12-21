<script lang="ts" module>
	import type { VariantProps } from 'tailwind-variants';
	import { tv } from '#lib/utils.js';

	export const badgeVariants = tv({
		base: 'group/badge focus-ring inline-flex h-6 w-fit shrink-0 items-center justify-center gap-1 overflow-hidden rounded-control px-2.5 text-caption font-medium whitespace-nowrap transition-[color,background-color,text-decoration-color] duration-200 ease-glass has-data-[icon=inline-end]:pr-2 has-data-[icon=inline-start]:pl-2 [&>svg]:pointer-events-none [&>svg]:size-3!',
		variants: {
			variant: {
				default: 'bg-primary text-primary-foreground [a]:hover:brightness-110',
				secondary:
					'bg-secondary text-secondary-foreground [--tint-base:var(--secondary)] [a]:hover:tint',
				outline: 'glass-thin text-foreground [a]:hover:tint',
				success: 'bg-success/14 text-success-text',
				warning: 'bg-warning/18 text-warning-text',
				destructive: 'bg-destructive/12 text-destructive-text [a]:hover:bg-destructive/18',
				ghost: 'hover:bg-fill',
				link: 'text-primary-text underline decoration-primary/35 decoration-1 underline-offset-[0.2em] hover:decoration-primary'
			}
		},
		defaultVariants: {
			variant: 'default'
		}
	});

	export type BadgeVariant = VariantProps<typeof badgeVariants>['variant'];
</script>

<script lang="ts">
	import { cn, type WithElementRef } from '#lib/utils.js';
	import type { HTMLAnchorAttributes } from 'svelte/elements';

	let {
		ref = $bindable(null),
		href,
		class: className,
		variant = 'default',
		children,
		...restProps
	}: WithElementRef<HTMLAnchorAttributes> & {
		variant?: BadgeVariant;
	} = $props();
</script>

<svelte:element
	this={href ? 'a' : 'span'}
	bind:this={ref}
	data-slot="badge"
	{href}
	class={cn(badgeVariants({ variant }), className)}
	{...restProps}
>
	{@render children?.()}
</svelte:element>
