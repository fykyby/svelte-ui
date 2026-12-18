<script lang="ts">
	import { Card, Stats, TrendChart, type Stat } from '#lib';

	const stats: Stat[] = [
		{ value: '8,000+', label: 'Teams building with it' },
		{ value: '3%', label: 'Flat platform fee' },
		{ value: '99.9%', label: 'Uptime guarantee' },
		{ value: '$70M', label: 'Paid out to creators' }
	];

	const payouts = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'].map((month, i) => ({
		month,
		payouts: [31, 38, 44, 52, 61, 70][i]
	}));
</script>

<Stats.Root
	variant="split"
	eyebrow="Our track record"
	title="Trusted by thousands of teams"
	description="Pair the numbers with a chart, a photo or a screenshot."
	{stats}
>
	{#snippet media()}
		<Card.Root>
			<Card.Header>
				<Card.Title>Paid out to creators</Card.Title>
				<Card.Description>Total, $M</Card.Description>
			</Card.Header>
			<Card.Content>
				<TrendChart.Root
					type="area"
					data={payouts}
					x="month"
					series={[{ key: 'payouts', label: 'Payouts' }]}
				/>
			</Card.Content>
		</Card.Root>
	{/snippet}
</Stats.Root>
