<script lang="ts">
	import { Badge, DragDrop, type DragDropMove } from '#lib';

	type Task = { id: number; title: string; tag: string };

	let columns = $state<{ name: string; tasks: Task[] }[]>([
		{
			name: 'To do',
			tasks: [
				{ id: 1, title: 'Update the pricing page', tag: 'Website' },
				{ id: 2, title: 'Plan the June release', tag: 'Product' },
				{ id: 3, title: 'Reply to beta feedback', tag: 'Support' }
			]
		},
		{ name: 'In progress', tasks: [{ id: 4, title: 'New onboarding emails', tag: 'Marketing' }] },
		{ name: 'Done', tasks: [] }
	]);

	function save({ item, to, toIndex }: DragDropMove<Task>) {
		console.log(`Save: ${item.title} is now number ${toIndex + 1} in ${to}`);
	}
</script>

<!-- @container: the columns sit side by side when the board has room, whatever the window's width. -->
<div class="@container w-full">
	<DragDrop.Root onMove={save} class="grid gap-6 @2xl:grid-cols-3">
		{#each columns as column (column.name)}
			<section class="flex flex-col rounded-dialog glass p-2">
				<h3 class="flex justify-between px-4 py-3 text-subhead font-medium">
					{column.name}
					<span class="text-muted-foreground tabular-nums">{column.tasks.length}</span>
				</h3>
				<!-- flex-1: the list fills the column, so tasks can be dropped anywhere in it. -->
				<DragDrop.List
					bind:items={column.tasks}
					name={column.name}
					getKey={(task: Task) => task.id}
					getLabel={(task: Task) => task.title}
					aria-label={column.name}
					card
					class="flex-1"
					itemClass="flex-col items-start glass-thick"
				>
					{#snippet item(task: Task)}
						<span class="font-medium">{task.title}</span>
						<Badge.Root variant="secondary">{task.tag}</Badge.Root>
					{/snippet}
					{#snippet empty()}
						<p class="px-4 py-3 text-subhead text-muted-foreground">Drop tasks here</p>
					{/snippet}
				</DragDrop.List>
			</section>
		{/each}
	</DragDrop.Root>
</div>
