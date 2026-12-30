<script lang="ts">
	import { DragDrop } from '#lib';

	type Step = { id: string; title: string; time: string };

	let steps = $state<Step[]>([
		{ id: 'brief', title: 'Write the brief', time: '1 day' },
		{ id: 'design', title: 'Design the pages', time: '4 days' },
		{ id: 'build', title: 'Build the site', time: '6 days' },
		{ id: 'launch', title: 'Launch', time: '1 day' }
	]);
</script>

<!-- With a Handle, only it drags the item. Without one, all of the item does. -->
<DragDrop.Root class="w-full max-w-md">
	<DragDrop.List
		bind:items={steps}
		getKey={(step: Step) => step.id}
		getLabel={(step: Step) => step.title}
		aria-label="Project steps"
		card
	>
		{#snippet item(step: Step)}
			<DragDrop.Handle />
			<span class="min-w-0 flex-1 truncate font-medium">{step.title}</span>
			<span class="text-muted-foreground">{step.time}</span>
		{/snippet}
	</DragDrop.List>
</DragDrop.Root>
