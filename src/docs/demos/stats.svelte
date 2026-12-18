<script lang="ts">
	import { Stats, type Stat } from '#lib';

	const stats: Stat[] = [
		{ value: '8,000+', label: 'Teams building with it' },
		{ value: '3%', label: 'Flat platform fee' },
		{ value: '99.9%', label: 'Uptime guarantee' },
		{ value: '$70M', label: 'Paid out to creators' }
	];
</script>

<Stats.Root
	eyebrow="Our track record"
	title="Trusted by thousands of teams"
	description="Give each stat a formatted value and a short label. Add card to put them on glass cards."
	{stats}
/>
