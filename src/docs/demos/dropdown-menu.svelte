<script lang="ts">
	import { Avatar, Button, DropdownMenu } from '#lib';
	import UserIcon from '@lucide/svelte/icons/user';
	import SettingsIcon from '@lucide/svelte/icons/settings';
	import LogOutIcon from '@lucide/svelte/icons/log-out';

	let showStatus = $state(true);
	let showActivity = $state(false);
</script>

<div class="flex items-center gap-4">
	<DropdownMenu.Root>
		<DropdownMenu.Trigger>
			{#snippet child({ props })}
				<Button.Root variant="outline" {...props}>Open menu</Button.Root>
			{/snippet}
		</DropdownMenu.Trigger>
		<DropdownMenu.Content align="center" class="w-56">
			<DropdownMenu.Label>My account</DropdownMenu.Label>
			<DropdownMenu.Separator />
			<DropdownMenu.Item>
				<UserIcon /> Profile <DropdownMenu.Shortcut>⇧⌘P</DropdownMenu.Shortcut>
			</DropdownMenu.Item>
			<DropdownMenu.Item>
				<SettingsIcon /> Settings <DropdownMenu.Shortcut>⌘,</DropdownMenu.Shortcut>
			</DropdownMenu.Item>
			<DropdownMenu.Separator />
			<DropdownMenu.CheckboxItem bind:checked={showStatus}>
				Show status bar
			</DropdownMenu.CheckboxItem>
			<DropdownMenu.CheckboxItem bind:checked={showActivity}>
				Show activity
			</DropdownMenu.CheckboxItem>
			<DropdownMenu.Separator />
			<DropdownMenu.Item variant="destructive"><LogOutIcon /> Log out</DropdownMenu.Item>
		</DropdownMenu.Content>
	</DropdownMenu.Root>

	<!-- Any element can be the trigger: the child snippet hands it the trigger's props.
     Here the avatar sits in a native button, so it stays focusable and keyboard-operable. -->
	<DropdownMenu.Root>
		<DropdownMenu.Trigger>
			{#snippet child({ props })}
				<button {...props} class="rounded-full focus-ring" aria-label="Account menu">
					<Avatar.Root><Avatar.Fallback>AL</Avatar.Fallback></Avatar.Root>
				</button>
			{/snippet}
		</DropdownMenu.Trigger>
		<DropdownMenu.Content align="end" class="w-48">
			<DropdownMenu.Label>Ada Lovelace</DropdownMenu.Label>
			<DropdownMenu.Separator />
			<DropdownMenu.Item>Profile</DropdownMenu.Item>
			<DropdownMenu.Item variant="destructive">Log out</DropdownMenu.Item>
		</DropdownMenu.Content>
	</DropdownMenu.Root>
</div>
