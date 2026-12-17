<script lang="ts">
	import type { Component, Snippet } from 'svelte';
	import TrendingUpIcon from '@lucide/svelte/icons/trending-up';
	import TrendingDownIcon from '@lucide/svelte/icons/trending-down';
	import * as Card from '#lib/components/card/index.js';
	import { cn } from '#lib/utils.js';

	type Props = {
		label: string;
		value: string | number;
		/** Change vs. previous period, in percent. Positive = up. */
		delta?: number;
		/** Small caption under the value, e.g. "vs. last month". */
		caption?: string;
		icon?: Component;
		children?: Snippet;
		class?: string;
	};

	let { label, value, delta, caption, icon: Icon, children, class: className }: Props = $props();
	const up = $derived((delta ?? 0) >= 0);
</script>

<Card.Root data-slot="stat-card" class={cn('gap-3', className)}>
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
						up ? 'text-success' : 'text-destructive'
					)}
				>
					{#if up}<TrendingUpIcon class="size-4" />{:else}<TrendingDownIcon class="size-4" />{/if}
					{up ? '+' : ''}{delta}%
				</span>
			{/if}
			{#if caption}<span>{caption}</span>{/if}
			{@render children?.()}
		</Card.Content>
	{/if}
</Card.Root>
