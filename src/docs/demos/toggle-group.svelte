<script lang="ts">
	import { Field, ToggleGroup } from '#lib';
	import BoldIcon from '@lucide/svelte/icons/bold';
	import ItalicIcon from '@lucide/svelte/icons/italic';
	import UnderlineIcon from '@lucide/svelte/icons/underline';
	import LayoutGridIcon from '@lucide/svelte/icons/layout-grid';
	import ListIcon from '@lucide/svelte/icons/list';

	let view = $state('grid');
	let format = $state(['bold']);
</script>

<div class="flex flex-wrap items-start gap-10">
	<!-- One choice. With required, one is always chosen. -->
	<Field.Root>
		<Field.Label>View</Field.Label>
		<ToggleGroup.Root type="single" required bind:value={view}>
			<ToggleGroup.Item value="grid">
				<LayoutGridIcon data-icon="inline-start" /> Grid
			</ToggleGroup.Item>
			<ToggleGroup.Item value="list">
				<ListIcon data-icon="inline-start" /> List
			</ToggleGroup.Item>
		</ToggleGroup.Root>
	</Field.Root>
	<!-- Any number of choices. -->
	<Field.Root>
		<Field.Label>Format</Field.Label>
		<ToggleGroup.Root type="multiple" bind:value={format}>
			<ToggleGroup.Item value="bold" size="icon" aria-label="Bold"><BoldIcon /></ToggleGroup.Item>
			<ToggleGroup.Item value="italic" size="icon" aria-label="Italic">
				<ItalicIcon />
			</ToggleGroup.Item>
			<ToggleGroup.Item value="underline" size="icon" aria-label="Underline">
				<UnderlineIcon />
			</ToggleGroup.Item>
		</ToggleGroup.Root>
	</Field.Root>
</div>
