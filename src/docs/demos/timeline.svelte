<script lang="ts">
	import { Timeline, type TimelineEntry } from '#lib';

	const entries: TimelineEntry[] = [
		{
			date: 'June 12, 2026',
			datetime: '2026-06-12',
			badge: 'v3.2',
			title: 'Scheduled reports',
			description: 'Send any dashboard to your team every morning, as a PDF or a link.',
			href: '#timeline'
		},
		{
			date: 'April 28, 2026',
			datetime: '2026-04-28',
			badge: 'v3.1',
			title: 'Dark mode everywhere',
			description: 'Charts, exports and emails now follow your system appearance.'
		},
		{
			date: 'February 3, 2026',
			datetime: '2026-02-03',
			badge: 'v3.0',
			title: 'A faster editor',
			description: 'Large workspaces open four times faster, and edits sync in real time.'
		}
	];
</script>

<Timeline.Root
	eyebrow="Changelog"
	title="What's new"
	description="New features and improvements, every few weeks."
	{entries}
/>
