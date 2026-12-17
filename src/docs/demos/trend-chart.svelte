<script lang="ts">
	import { Card, TrendChart } from '#lib';

	const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'];
	const visitors = months.map((m, i) => ({
		date: new Date(2026, i, 1),
		desktop: [186, 305, 237, 273, 309, 314][i],
		mobile: [80, 200, 120, 190, 130, 240][i]
	}));
	const revenue = months.map((month, i) => ({ month, revenue: [12, 19, 15, 22, 27, 31][i] }));
	const series = [
		{ key: 'desktop', label: 'Desktop' },
		{ key: 'mobile', label: 'Mobile' }
	];
	const monthName = (d: Date) => d.toLocaleDateString('en-US', { month: 'short' });
	const monthYear = (d: Date) => d.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
</script>

<div class="grid w-full grid-cols-[repeat(auto-fit,minmax(20rem,1fr))] gap-4">
	<Card.Root>
		<Card.Header>
			<Card.Title>Visitors</Card.Title>
			<Card.Description>Stacked area, last 6 months</Card.Description>
		</Card.Header>
		<Card.Content>
			<TrendChart.Root
				type="area"
				data={visitors}
				x="date"
				{series}
				stacked
				formatX={monthName}
				formatLabel={monthYear}
			/>
		</Card.Content>
	</Card.Root>
	<Card.Root>
		<Card.Header>
			<Card.Title>Revenue</Card.Title>
			<Card.Description>Bar chart, $k per month</Card.Description>
		</Card.Header>
		<Card.Content>
			<TrendChart.Root
				type="bar"
				data={revenue}
				x="month"
				series={[{ key: 'revenue', label: 'Revenue' }]}
			/>
		</Card.Content>
	</Card.Root>
</div>
