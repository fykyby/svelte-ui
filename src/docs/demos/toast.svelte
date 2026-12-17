<script lang="ts">
	import { Button, toast } from '#lib';
</script>

<!-- Toasts need a single <Toast.Toaster /> in the root layout. They match Alert's variants. -->
<div class="flex flex-wrap items-center gap-3">
	<Button.Root variant="secondary" onclick={() => toast('Draft saved')}>Default</Button.Root>
	<Button.Root
		variant="secondary"
		onclick={() => toast.info('A new version is available', { description: 'Reload to update.' })}
	>
		Info
	</Button.Root>
	<Button.Root
		variant="secondary"
		onclick={() =>
			toast.success('Changes saved', { description: 'Your profile has been updated.' })}
	>
		Success
	</Button.Root>
	<Button.Root
		variant="secondary"
		onclick={() =>
			toast.warning('Storage almost full', { description: "You've used 92% of your storage." })}
	>
		Warning
	</Button.Root>
	<Button.Root
		variant="secondary"
		onclick={() => toast.error('Payment failed', { description: 'Please try another card.' })}
	>
		Error
	</Button.Root>
</div>
