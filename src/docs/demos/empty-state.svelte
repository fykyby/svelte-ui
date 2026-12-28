<script lang="ts">
	import { Button, EmptyState } from '#lib';
	import FolderIcon from '@lucide/svelte/icons/folder';
</script>

<EmptyState.Root>
	<EmptyState.Icon><FolderIcon /></EmptyState.Icon>
	<EmptyState.Header>
		<EmptyState.Title>No projects yet</EmptyState.Title>
		<EmptyState.Description>
			Create your first project to start planning, or import one you already have.
		</EmptyState.Description>
	</EmptyState.Header>
	<EmptyState.Actions>
		<Button.Root>New project</Button.Root>
		<Button.Root variant="outline">Import</Button.Root>
	</EmptyState.Actions>
</EmptyState.Root>
