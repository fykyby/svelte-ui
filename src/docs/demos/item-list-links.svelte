<script lang="ts">
	import { Badge, ItemList } from '#lib';
	import FileTextIcon from '@lucide/svelte/icons/file-text';

	const documents = [
		{ title: 'Launch plan', edited: 'Edited 2 hours ago', status: 'Draft' },
		{ title: 'Brand guidelines', edited: 'Edited yesterday' },
		{ title: 'Interview notes', edited: 'Edited last week' }
	];
</script>

<!-- A Title with an href makes the whole row clickable. -->
<ItemList.Root card class="max-w-lg">
	{#each documents as document (document.title)}
		<ItemList.Item>
			<ItemList.Media><FileTextIcon /></ItemList.Media>
			<ItemList.Content>
				<ItemList.Title href="#item-list">{document.title}</ItemList.Title>
				<ItemList.Description>{document.edited}</ItemList.Description>
			</ItemList.Content>
			{#if document.status}
				<ItemList.Actions>
					<Badge.Root variant="secondary">{document.status}</Badge.Root>
				</ItemList.Actions>
			{/if}
		</ItemList.Item>
	{/each}
</ItemList.Root>
