<script lang="ts">
	import { ComparisonTable, type ComparisonColumn, type ComparisonFeature } from '#lib';

	const columns: ComparisonColumn[] = [
		{ name: 'Tone Air', action: 'Learn more', href: '#comparison-table' },
		{ name: 'Tone Pro', action: 'Learn more', href: '#comparison-table', featured: true },
		{ name: 'Tone Max', action: 'Learn more', href: '#comparison-table' }
	];

	const features: ComparisonFeature[] = [
		{ group: 'Sound', name: 'Active noise cancelling', values: [false, true, true] },
		{ group: 'Sound', name: 'Spatial audio', values: [true, true, true] },
		{ group: 'Sound', name: 'Lossless playback', values: [false, false, true] },
		{ group: 'Battery', name: 'Listening time', values: ['6 hours', '8 hours', '20 hours'] },
		{ group: 'Battery', name: 'With the case', values: ['24 hours', '30 hours', false] },
		{ group: 'Battery', name: 'Wireless charging', values: [false, true, true] },
		{ group: 'Design', name: 'Water resistance', values: ['IPX4', 'IPX4', false] },
		{ group: 'Design', name: 'Weight', values: ['4 g', '5 g', '385 g'] }
	];
</script>

<ComparisonTable.Root
	eyebrow="Compare"
	title="Which Tone is right for you?"
	description="Every model pairs instantly with all your devices."
	{columns}
	{features}
/>
