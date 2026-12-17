<script lang="ts">
	import { Button, Cta } from '#lib';
</script>

<Cta.Root
	variant="card"
	title="Ready to ship?"
	description="Install the kit and build your first page in minutes."
>
	{#snippet actions()}
		<Button.Root size="lg">Get started</Button.Root>
		<Button.Root size="lg" variant="outline">Read the docs</Button.Root>
	{/snippet}
</Cta.Root>
