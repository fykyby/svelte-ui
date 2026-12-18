<script lang="ts">
	import { Tabs } from '#lib';
	import LayoutGridIcon from '@lucide/svelte/icons/layout-grid';
	import ChartLineIcon from '@lucide/svelte/icons/chart-line';
	import SettingsIcon from '@lucide/svelte/icons/settings';

	const panels = {
		overview: 'A summary of your project at a glance.',
		analytics: 'Traffic, conversions and retention.',
		settings: 'Manage members, billing and integrations.'
	};
</script>

<div class="grid w-full max-w-md grid-cols-1 gap-10">
	<Tabs.Root value="overview">
		<Tabs.List class="w-full">
			<Tabs.Trigger value="overview">Overview</Tabs.Trigger>
			<Tabs.Trigger value="analytics">Analytics</Tabs.Trigger>
			<Tabs.Trigger value="settings">Settings</Tabs.Trigger>
		</Tabs.List>
		{#each Object.entries(panels) as [value, text] (value)}
			<Tabs.Content {value} class="px-1 text-muted-foreground">{text}</Tabs.Content>
		{/each}
	</Tabs.Root>

	<Tabs.Root value="analytics">
		<Tabs.List variant="line">
			<Tabs.Trigger value="overview">
				<LayoutGridIcon data-icon="inline-start" /> Overview
			</Tabs.Trigger>
			<Tabs.Trigger value="analytics">
				<ChartLineIcon data-icon="inline-start" /> Analytics
			</Tabs.Trigger>
			<Tabs.Trigger value="settings">
				<SettingsIcon data-icon="inline-start" /> Settings
			</Tabs.Trigger>
		</Tabs.List>
		{#each Object.entries(panels) as [value, text] (value)}
			<Tabs.Content {value} class="px-1 text-muted-foreground">{text}</Tabs.Content>
		{/each}
	</Tabs.Root>
</div>
