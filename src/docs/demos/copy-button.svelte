<script lang="ts">
	import { CopyButton, Field, InputGroup } from '#lib';

	const link = 'https://example.com/invite/k7f2';
</script>

<div class="grid w-full max-w-sm gap-6">
	<Field.Root>
		<Field.Label>Invite link</Field.Label>
		<InputGroup.Root>
			<InputGroup.Input readonly value={link} />
			<CopyButton.Root value={link} size="icon-sm" />
		</InputGroup.Root>
	</Field.Root>
	<CopyButton.Root value={link} variant="outline" class="justify-self-start">
		Copy link
	</CopyButton.Root>
</div>
