<script lang="ts">
	import { Card, ItemList, Switch } from '#lib';

	let settings = $state([
		{ id: 'comments', title: 'Comments', description: 'When someone replies to you.', on: true },
		{ id: 'mentions', title: 'Mentions', description: 'When someone names you.', on: true },
		{ id: 'digest', title: 'Weekly digest', description: 'A summary every Monday.', on: false }
	]);
</script>

<!-- Inside a card, the rows line up with its title. -->
<Card.Root class="w-full max-w-lg">
	<Card.Header>
		<Card.Title>Notifications</Card.Title>
		<Card.Description>Choose what we email you about.</Card.Description>
	</Card.Header>
	<Card.Content>
		<ItemList.Root>
			{#each settings as setting (setting.id)}
				<ItemList.Item>
					<ItemList.Content>
						<ItemList.Title id="{setting.id}-title">{setting.title}</ItemList.Title>
						<ItemList.Description>{setting.description}</ItemList.Description>
					</ItemList.Content>
					<ItemList.Actions>
						<Switch.Root bind:checked={setting.on} aria-labelledby="{setting.id}-title" />
					</ItemList.Actions>
				</ItemList.Item>
			{/each}
		</ItemList.Root>
	</Card.Content>
</Card.Root>
