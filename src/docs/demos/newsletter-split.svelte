<script lang="ts">
	import { Link, Newsletter, toast } from '#lib';

	let email = $state('');
</script>

<Newsletter.Root
	variant="split"
	card
	title="Get product news and updates"
	description="One email a month. Unsubscribe at any time."
	bind:email
	onsubmit={(event: SubmitEvent) => {
		event.preventDefault();
		toast.success(`Subscribed ${email}`);
		email = '';
	}}
>
	{#snippet note()}
		We care about your data. Read our <Link.Root href="#newsletter">privacy policy</Link.Root>.
	{/snippet}
</Newsletter.Root>
