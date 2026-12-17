<script lang="ts">
	import { Button, Dialog, Input, Label } from '#lib';
</script>

<Dialog.Root>
	<Dialog.Trigger>
		{#snippet child({ props })}
			<Button.Root {...props}>Open dialog</Button.Root>
		{/snippet}
	</Dialog.Trigger>
	<Dialog.Content class="sm:max-w-md">
		<Dialog.Header>
			<Dialog.Title>Edit profile</Dialog.Title>
			<Dialog.Description>Make changes to your profile here.</Dialog.Description>
		</Dialog.Header>
		<div class="grid gap-2">
			<Label.Root for="name">Name</Label.Root>
			<Input.Root id="name" value="Ada Lovelace" />
		</div>
		<Dialog.Footer>
			<Dialog.Close>
				{#snippet child({ props })}
					<Button.Root {...props}>Save changes</Button.Root>
				{/snippet}
			</Dialog.Close>
		</Dialog.Footer>
	</Dialog.Content>
</Dialog.Root>
