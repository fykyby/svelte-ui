<script lang="ts">
	import { Button, Input, Popover, toast } from '#lib';
	import Share2Icon from '@lucide/svelte/icons/share-2';

	const url = 'https://svelte-ui.dev/docs/popover';
	let open = $state(false);

	async function copy() {
		open = false;
		try {
			await navigator.clipboard.writeText(url);
			toast.success('Link copied');
		} catch {
			toast.error("Couldn't copy the link");
		}
	}
</script>

<Popover.Root bind:open>
	<Popover.Trigger>
		{#snippet child({ props })}
			<Button.Root variant="outline" {...props}><Share2Icon /> Share</Button.Root>
		{/snippet}
	</Popover.Trigger>
	<Popover.Content class="w-80">
		<Popover.Header>
			<Popover.Title>Share this page</Popover.Title>
			<Popover.Description>Anyone with the link can view it.</Popover.Description>
		</Popover.Header>
		<div class="flex gap-3">
			<Input.Root value={url} readonly aria-label="Link" class="min-w-0 flex-1" />
			<Button.Root class="shrink-0" onclick={copy}>Copy</Button.Root>
		</div>
	</Popover.Content>
</Popover.Root>
