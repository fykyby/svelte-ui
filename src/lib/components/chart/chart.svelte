<script lang="ts" module>
	export type ChartSeries = {
		/** Key in each data row holding the value. */
		key: string;
		label: string;
		/** Any CSS color. Defaults to the theme's `--chart-N` tokens. */
		color?: string;
	};
</script>

<script lang="ts">
	import { scaleBand, scaleUtc } from 'd3-scale';
	import { curveNatural } from 'd3-shape';
	import { AreaChart, BarChart, LineChart } from 'layerchart';
	import ChartContainer from './chart-container.svelte';
	import ChartTooltip from './chart-tooltip.svelte';
	import type { ChartConfig } from './chart-utils.js';
	import { cn } from '#lib/utils.js';

	type Props = {
		type?: 'area' | 'line' | 'bar';
		data: Record<string, unknown>[];
		/** Key for the x axis. Dates use a time scale (area/line); strings use a band scale (bar). */
		x: string;
		series: ChartSeries[];
		/** Stack multiple series (area and bar only). */
		stacked?: boolean;
		/** Format x-axis tick labels. */
		formatX?: (value: any) => string; // eslint-disable-line @typescript-eslint/no-explicit-any
		/** Format the x value in the tooltip. Defaults to formatX, then to a readable date for dates. */
		formatLabel?: (value: any) => string; // eslint-disable-line @typescript-eslint/no-explicit-any
		legend?: boolean;
		class?: string;
	};

	let {
		type = 'area',
		data,
		x,
		series,
		stacked = false,
		formatX,
		formatLabel,
		legend = false,
		class: className
	}: Props = $props();

	const resolved = $derived(
		series.map((s, i) => ({ ...s, color: s.color ?? `var(--chart-${(i % 5) + 1})` }))
	);
	const config = $derived(
		Object.fromEntries(
			resolved.map((s) => [s.key, { label: s.label, color: s.color }])
		) satisfies ChartConfig
	);
	const isTime = $derived(data[0]?.[x] instanceof Date);
	const seriesLayout = $derived(stacked ? 'stack' : 'overlap');

	const dateFormat = new Intl.DateTimeFormat(undefined, { dateStyle: 'medium' });
	// Tooltip heading: never show a raw Date string.
	function tooltipLabel(value: unknown): string {
		if (formatLabel) return formatLabel(value);
		if (formatX) return formatX(value);
		if (value instanceof Date) return dateFormat.format(value);
		return String(value);
	}
</script>

<ChartContainer {config} class={cn('aspect-auto h-64 w-full', className)}>
	{#if type === 'bar'}
		<BarChart
			{data}
			{x}
			xScale={scaleBand().padding(0.25)}
			axis="x"
			series={resolved}
			{seriesLayout}
			{legend}
			props={{
				bars: { stroke: 'none', rounded: stacked ? 'none' : 'all', radius: 6 },
				highlight: { area: { fill: 'none' } },
				xAxis: { format: formatX }
			}}
		>
			{#snippet tooltip()}
				<ChartTooltip labelFormatter={tooltipLabel} />
			{/snippet}
		</BarChart>
	{:else if type === 'line'}
		<LineChart
			{data}
			{x}
			xScale={isTime ? scaleUtc() : undefined}
			axis="x"
			series={resolved}
			{legend}
			props={{
				spline: { curve: curveNatural, class: 'stroke-2' },
				xAxis: { format: formatX }
			}}
		>
			{#snippet tooltip()}
				<ChartTooltip indicator="line" labelFormatter={tooltipLabel} />
			{/snippet}
		</LineChart>
	{:else}
		<AreaChart
			{data}
			{x}
			xScale={isTime ? scaleUtc() : undefined}
			axis="x"
			series={resolved}
			{seriesLayout}
			{legend}
			props={{
				area: { curve: curveNatural, fillOpacity: 0.35, line: { class: 'stroke-1' } },
				xAxis: { format: formatX }
			}}
		>
			{#snippet tooltip()}
				<ChartTooltip indicator="line" labelFormatter={tooltipLabel} />
			{/snippet}
		</AreaChart>
	{/if}
</ChartContainer>
