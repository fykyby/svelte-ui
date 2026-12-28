<script lang="ts">
	import { Avatar, Button, DropdownMenu, ItemList } from '#lib';
	import EllipsisIcon from '@lucide/svelte/icons/ellipsis';

	const members = [
		{ name: 'Maya Chen', email: 'maya@example.com', role: 'Owner', avatar: '/demo/avatar-1.svg' },
		{ name: 'Tom Okafor', email: 'tom@example.com', role: 'Editor', avatar: '/demo/avatar-2.svg' },
		{ name: 'Lena Novak', email: 'lena@example.com', role: 'Viewer', avatar: '/demo/avatar-3.svg' }
	];
</script>

<ItemList.Root card class="max-w-lg">
	{#each members as member (member.email)}
		<ItemList.Item>
			<ItemList.Media>
				<Avatar.Root><Avatar.Image src={member.avatar} alt="" /></Avatar.Root>
			</ItemList.Media>
			<ItemList.Content>
				<ItemList.Title>{member.name}</ItemList.Title>
				<ItemList.Description class="truncate">{member.email}</ItemList.Description>
			</ItemList.Content>
			<ItemList.Actions>
				<span class="text-muted-foreground">{member.role}</span>
				<DropdownMenu.Root>
					<DropdownMenu.Trigger>
						{#snippet child({ props })}
							<Button.Root
								variant="ghost"
								size="icon-sm"
								aria-label="Options for {member.name}"
								{...props}
							>
								<EllipsisIcon />
							</Button.Root>
						{/snippet}
					</DropdownMenu.Trigger>
					<DropdownMenu.Content align="end">
						<DropdownMenu.Item>Change role</DropdownMenu.Item>
						<DropdownMenu.Item variant="destructive">Remove</DropdownMenu.Item>
					</DropdownMenu.Content>
				</DropdownMenu.Root>
			</ItemList.Actions>
		</ItemList.Item>
	{/each}
</ItemList.Root>
