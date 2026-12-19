<script lang="ts">
	import { Button, Field, Input, Sheet } from '#lib';
</script>

<Sheet.Root>
	<Sheet.Trigger>
		{#snippet child({ props })}
			<Button.Root variant="outline" {...props}>Open from the bottom</Button.Root>
		{/snippet}
	</Sheet.Trigger>
	<Sheet.Content side="bottom">
		<Sheet.Header>
			<Sheet.Title>Edit profile</Sheet.Title>
			<Sheet.Description>Changes show on your public page.</Sheet.Description>
		</Sheet.Header>
		<div class="grid gap-6">
			<Field.Root>
				<Field.Label>Name</Field.Label>
				<Input.Root value="Ada Lovelace" />
			</Field.Root>
			<Field.Root>
				<Field.Label>Username</Field.Label>
				<Input.Root value="ada" />
			</Field.Root>
		</div>
		<Sheet.Footer>
			<Sheet.Close>
				{#snippet child({ props })}
					<Button.Root {...props}>Save changes</Button.Root>
				{/snippet}
			</Sheet.Close>
		</Sheet.Footer>
	</Sheet.Content>
</Sheet.Root>
