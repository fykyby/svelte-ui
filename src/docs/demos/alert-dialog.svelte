<script lang="ts">
	import { AlertDialog, Button, toast } from '#lib';

	let open = $state(false);
	let deleting = $state(false);

	// The dialog stays open while the work runs, and closes when it's done.
	async function remove() {
		deleting = true;
		await new Promise((resolve) => setTimeout(resolve, 1500));
		deleting = false;
		open = false;
		toast.success('Project deleted');
	}
</script>

<AlertDialog.Root bind:open>
	<AlertDialog.Trigger>
		{#snippet child({ props })}
			<Button.Root variant="destructive" {...props}>Delete project</Button.Root>
		{/snippet}
	</AlertDialog.Trigger>
	<AlertDialog.Content>
		<AlertDialog.Header>
			<AlertDialog.Title>Delete this project?</AlertDialog.Title>
			<AlertDialog.Description>
				Its pages, files and history are removed for everyone. You can’t undo this.
			</AlertDialog.Description>
		</AlertDialog.Header>
		<AlertDialog.Footer>
			<AlertDialog.Cancel disabled={deleting}>Cancel</AlertDialog.Cancel>
			<AlertDialog.Action variant="destructive" loading={deleting} onclick={remove}>
				Delete project
			</AlertDialog.Action>
		</AlertDialog.Footer>
	</AlertDialog.Content>
</AlertDialog.Root>
