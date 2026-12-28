<script lang="ts">
	import { Command, toast } from '#lib';
	import FolderIcon from '@lucide/svelte/icons/folder';
	import InboxIcon from '@lucide/svelte/icons/inbox';
	import PlusIcon from '@lucide/svelte/icons/plus';
	import SettingsIcon from '@lucide/svelte/icons/settings';
	import UserPlusIcon from '@lucide/svelte/icons/user-plus';

	const run = () => toast('Done');
</script>

<!-- On its own it has no surface, so give it one. -->
<Command.Root class="max-w-md glass">
	<Command.Input placeholder="Search or run a command" />
	<Command.List>
		<Command.Empty>No results found.</Command.Empty>
		<Command.Group heading="Actions">
			<Command.Item onSelect={run} keywords={['create', 'add']}>
				<PlusIcon /> New project
			</Command.Item>
			<Command.Item onSelect={run} keywords={['add', 'member']}>
				<UserPlusIcon /> Invite people
			</Command.Item>
		</Command.Group>
		<Command.Separator />
		<Command.Group heading="Go to">
			<Command.Item onSelect={run}><FolderIcon /> Projects</Command.Item>
			<Command.Item onSelect={run}><InboxIcon /> Inbox</Command.Item>
			<Command.Item onSelect={run} keywords={['preferences']}>
				<SettingsIcon /> Settings
			</Command.Item>
		</Command.Group>
	</Command.List>
</Command.Root>
