<script lang="ts">
	import { Field, FileUpload } from '#lib';

	let files = $state<File[]>([]);
	let error = $state<string | null>(null);
</script>

<Field.Root class="w-full max-w-md">
	<Field.Label>Attachments</Field.Label>
	<FileUpload.Root
		bind:files
		multiple
		accept="image/*,.pdf"
		maxSize={5 * 1024 * 1024}
		description="Images or PDFs, up to 5 MB each"
		onReject={(rejected: File[]) =>
			(error = `${rejected.map((f) => f.name).join(', ')} can't be added: images or PDFs up to 5 MB only.`)}
		onAccept={() => (error = null)}
	/>
	<Field.Error errors={error} />
</Field.Root>
