<script lang="ts" module>
	import { buttonVariants, type ButtonSize, type ButtonVariant } from './variants.js';
	import { cn, type WithElementRef } from '#lib/utils.js';
	import type { HTMLAnchorAttributes, HTMLButtonAttributes } from 'svelte/elements';
	import type { Snippet } from 'svelte';

	export { buttonVariants, type ButtonSize, type ButtonVariant };

	export type ButtonProps = WithElementRef<HTMLButtonAttributes> &
		WithElementRef<HTMLAnchorAttributes> & {
			variant?: ButtonVariant;
			size?: ButtonSize;
			/**
			 * Render your own element instead of <button>/<a>, like Bits UI's `child`. Spread `props`
			 * (button classes, data-slot and every other attribute and handler you passed) onto it.
			 * Keep it focusable and keyboard-operable, e.g. a link component or a native button.
			 */
			child?: Snippet<[{ props: Record<string, unknown> & { class: string } }]>;
		};
</script>

<script lang="ts">
	let {
		class: className,
		variant = 'default',
		size = 'default',
		ref = $bindable(null),
		href = undefined,
		type = 'button',
		disabled,
		children,
		child,
		...restProps
	}: ButtonProps = $props();
</script>

{#if child}
	{@render child({
		props: {
			'data-slot': 'button',
			class: cn(buttonVariants({ variant, size }), className),
			href,
			disabled,
			...restProps
		}
	})}
{:else if href}
	<a
		bind:this={ref}
		data-slot="button"
		class={cn(buttonVariants({ variant, size }), className)}
		href={disabled ? undefined : href}
		aria-disabled={disabled}
		role={disabled ? 'link' : undefined}
		tabindex={disabled ? -1 : undefined}
		{...restProps}
	>
		{@render children?.()}
	</a>
{:else}
	<button
		bind:this={ref}
		data-slot="button"
		class={cn(buttonVariants({ variant, size }), className)}
		{type}
		{disabled}
		{...restProps}
	>
		{@render children?.()}
	</button>
{/if}
