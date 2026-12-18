import Root, { type ChartSeries } from './chart.svelte';
import ChartContainer from './chart-container.svelte';
import ChartTooltip from './chart-tooltip.svelte';

export { getPayloadConfigFromPayload, type ChartConfig } from './chart-utils.js';

// Root is the ready-made chart. Container and Tooltip are its building blocks, for a custom
// LayerChart chart in the same style.
export {
	Root,
	ChartContainer as Container,
	ChartTooltip as Tooltip,
	type ChartSeries,
	//
	Root as Chart,
	ChartContainer,
	ChartTooltip
};
