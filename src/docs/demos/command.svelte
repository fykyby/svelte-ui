<script lang="ts">
	import { onMount } from 'svelte';
	import { Button, Command, Kbd } from '#lib';
	import FolderIcon from '@lucide/svelte/icons/folder';
	import InboxIcon from '@lucide/svelte/icons/inbox';
	import PlusIcon from '@lucide/svelte/icons/plus';
	import SettingsIcon from '@lucide/svelte/icons/settings';
	import UserPlusIcon from '@lucide/svelte/icons/user-plus';

	let open = $state(false);

	// The key to show: ⌘ on a Mac, Ctrl elsewhere. Known only in the browser.
	let modifier = $state('Ctrl');
	onMount(() => {
		if (/Mac|iPhone|iPad/.test(navigator.userAgent)) modifier = '⌘';
	});

	function run() {
		open = false;
	}

	function onkeydown(e: KeyboardEvent) {
		if (e.key.toLowerCase() === 'k' && (e.metaKey || e.ctrlKey)) {
			e.preventDefault();
			open = !open;
		}
	}
</script>

<svelte:document {onkeydown} />

<Button.Root variant="outline" onclick={() => (open = true)}>
	Search
	<span class="flex gap-1"><Kbd.Root>{modifier}</Kbd.Root><Kbd.Root>K</Kbd.Root></span>
</Button.Root>

<Command.Dialog bind:open>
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
</Command.Dialog>
