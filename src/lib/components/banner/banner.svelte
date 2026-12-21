<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { HTMLAttributes } from 'svelte/elements';
	import ArrowRightIcon from '@lucide/svelte/icons/arrow-right';
	import XIcon from '@lucide/svelte/icons/x';
	import { Button } from '#lib/components/button/index.js';
	import Link from '#lib/components/link/link.svelte';
	import ContentView from '#lib/internal/content.svelte';
	import { cn, type Content, type WithElementRef } from '#lib/utils.js';
	import { bannerVariants } from './variants.js';
	import { useStrings } from '#lib/components/strings/context.js';

	type Props = WithElementRef<Omit<HTMLAttributes<HTMLDivElement>, 'title'>> & {
		/**
		 * The layout. `bar`: a full-width strip docked to the window's edge. `floating`: a glass panel,
		 * for the bottom of the window or anywhere on the page.
		 */
		variant?: 'bar' | 'floating';
		/** A bold lead-in before the message, like an event's name. */
		title?: Content;
		/** Makes the message a link, with an arrow after it. */
		href?: string;
		/** Buttons, e.g. Accept and Reject. They go under the message on a floating banner. */
		actions?: Snippet;
		/** Shows a button that hides the banner. */
		dismissible?: boolean;
		/** Whether the banner is shown. Set to false when it's dismissed. */
		open?: boolean;
		ondismiss?: () => void;
		/** Accessible label of the dismiss button. */
		dismissLabel?: string;
		/** The message. */
		children?: Snippet;
	};

	let {
		ref = $bindable(null),
		variant = 'bar',
		title,
		href,
		actions,
		dismissible = false,
		open = $bindable(true),
		ondismiss,
		dismissLabel,
		class: className,
		children,
		...restProps
	}: Props = $props();

	const strings = useStrings();

	const bar = $derived(variant === 'bar');
	// The bar puts actions beside the message; a floating banner stacks them under it.
	const stacked = $derived(!bar && !!actions);
</script>

{#snippet message()}
	{#if title}
		<strong class="font-semibold"><ContentView value={title} /></strong>
		{#if children}<span class="mx-2" aria-hidden="true">·</span>{/if}
	{/if}
	{#if children}
		{#if href}
			<Link {href} variant="subtle">
				{@render children()}<ArrowRightIcon class="ml-1 inline size-4 align-[-0.2em]" />
			</Link>
		{:else}
			{@render children()}
		{/if}
	{/if}
{/snippet}

<!-- An announcement or notice across the page: a bold title, a message (optionally a link),
     actions and a dismiss button, each only when given. Place it yourself: a bar at the top of
     the page, a floating one fixed near the bottom of the window. -->
{#if open}
	<div
		bind:this={ref}
		data-slot="banner"
		data-variant={variant}
		class={cn(bannerVariants({ variant }), stacked && 'items-start', className)}
		{...restProps}
	>
		<!-- In a bar, an empty twin of the dismiss button keeps the message centered. -->
		{#if bar && dismissible}<span class="size-8 shrink-0" aria-hidden="true"></span>{/if}
		<div
			class={cn(
				'flex min-w-0 flex-1 gap-3',
				stacked ? 'flex-col gap-4' : 'flex-wrap items-center',
				bar && 'justify-center text-center'
			)}
		>
			<p>{@render message()}</p>
			{#if actions}<div class="flex flex-wrap gap-3">{@render actions()}</div>{/if}
		</div>
		{#if dismissible}
			<!-- Centered on the first line of text: 32px button on a 20px line. -->
			<Button
				variant="ghost"
				size="icon-sm"
				class={cn('shrink-0', stacked && '-my-1.5')}
				onclick={() => {
					open = false;
					ondismiss?.();
				}}
			>
				<XIcon />
				<span class="sr-only">{dismissLabel ?? strings.dismiss}</span>
			</Button>
		{/if}
	</div>
{/if}
