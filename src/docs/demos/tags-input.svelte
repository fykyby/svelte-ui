<script lang="ts">
	import { Field, TagsInput } from '#lib';

	let emails = $state(['maya@example.com', 'tom@example.com']);
	let error = $state<string | null>(null);
</script>

<div class="w-full max-w-md">
	<Field.Root>
		<Field.Label>Invite people</Field.Label>
		<TagsInput.Root
			bind:value={emails}
			placeholder="name@example.com"
			validate={(tag: string) => /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(tag)}
			onValueChange={() => (error = null)}
			onReject={(tags: string[]) => (error = `Not an email address: ${tags.join(', ')}`)}
		/>
		<Field.Description>Press Enter or type a comma after each address.</Field.Description>
		<Field.Error errors={error} />
	</Field.Root>
</div>
