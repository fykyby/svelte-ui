<script lang="ts" module>
	import { buttonVariants, type ButtonSize, type ButtonVariant } from './variants.js';
	import { cn, type WithElementRef } from '#lib/utils.js';
	import type { HTMLAnchorAttributes, HTMLButtonAttributes } from 'svelte/elements';
	import type { Snippet } from 'svelte';
	import Spinner from '#lib/components/spinner/spinner.svelte';

	export { buttonVariants, type ButtonSize, type ButtonVariant };

	export type ButtonProps = WithElementRef<HTMLButtonAttributes> &
		WithElementRef<HTMLAnchorAttributes> & {
			variant?: ButtonVariant;
			size?: ButtonSize;
			/**
			 * Busy: the button is disabled (without fading) and a spinner fades in where its label was.
			 * The label stays in place, invisible, so the button keeps its width. Buttons only, not links.
			 */
			loading?: boolean;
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
		loading,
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
		data-loading={loading ? '' : undefined}
		class={cn(
			buttonVariants({ variant, size }),
			loading !== undefined && 'relative data-loading:disabled:opacity-100',
			className
		)}
		{type}
		disabled={disabled || loading}
		aria-busy={loading || undefined}
		{...restProps}
	>
		{#if loading === undefined}
			{@render children?.()}
		{:else}
			<!-- Only when a loading prop is passed, so other buttons keep their plain content. The two
			     cross-fade: the label out, the spinner in, growing slightly as it appears. -->
			<span
				class="inline-flex items-center justify-center gap-[inherit] transition-opacity duration-200 ease-glass group-data-loading/button:opacity-0"
			>
				{@render children?.()}
			</span>
			<span
				class="pointer-events-none absolute inset-0 flex scale-75 items-center justify-center opacity-0 transition-[opacity,scale] duration-200 ease-glass group-data-loading/button:scale-100 group-data-loading/button:opacity-100"
			>
				<Spinner label="" />
			</span>
		{/if}
	</button>
{/if}
