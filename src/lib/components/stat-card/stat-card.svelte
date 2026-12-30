<script lang="ts">
	import type { Component, Snippet } from 'svelte';
	import TrendingUpIcon from '@lucide/svelte/icons/trending-up';
	import MinusIcon from '@lucide/svelte/icons/minus';
	import TrendingDownIcon from '@lucide/svelte/icons/trending-down';
	import * as Card from '#lib/components/card/index.js';
	import { cn } from '#lib/utils.js';

	type Props = {
		label: string;
		value: string | number;
		/** Change vs. previous period, in percent. Positive = up, 0 = no change (gray). */
		delta?: number;
		/** For numbers that should go down, like churn or cost: a drop is green and a rise is red. */
		lowerIsBetter?: boolean;
		/** Small caption under the value, e.g. "vs. last month". */
		caption?: string;
		icon?: Component;
		children?: Snippet;
		id?: string;
		class?: string;
	};

	let {
		label,
		value,
		delta,
		lowerIsBetter = false,
		caption,
		icon: Icon,
		children,
		id,
		class: className
	}: Props = $props();
	const TrendIcon = $derived(!delta ? MinusIcon : delta > 0 ? TrendingUpIcon : TrendingDownIcon);
	const good = $derived(lowerIsBetter ? (delta ?? 0) < 0 : (delta ?? 0) > 0);
</script>

<Card.Root {id} data-slot="stat-card" class={cn('gap-3', className)}>
	<!-- A metric is a term/value pair, not a heading: screen readers read "MRR: $18.4k". -->
	<dl class="grid gap-1.5 px-(--card-spacing)">
		<dt
			class="flex items-center justify-between text-subhead leading-relaxed text-muted-foreground"
		>
			{label}
			{#if Icon}<Icon class="size-4" aria-hidden="true" />{/if}
		</dt>
		<dd class="text-title-2 tabular-nums">{value}</dd>
	</dl>
	{#if delta !== undefined || caption || children}
		<Card.Content class="flex-row items-center gap-2 text-subhead text-muted-foreground">
			{#if delta !== undefined}
				<span
					class={cn(
						'inline-flex items-center gap-1 font-medium',
						delta !== 0 && (good ? 'text-success-text' : 'text-destructive-text')
					)}
				>
					<TrendIcon class="size-4" aria-hidden="true" />
					{delta > 0 ? '+' : ''}{delta}%
				</span>
			{/if}
			{#if caption}<span>{caption}</span>{/if}
			{@render children?.()}
		</Card.Content>
	{/if}
</Card.Root>
