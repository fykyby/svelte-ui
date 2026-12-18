<script lang="ts">
	import { Banner, Button, Link, toast } from '#lib';

	let open = $state(true);

	function choose(choice: string) {
		open = false;
		toast(`Cookies: ${choice}`);
	}
</script>

<!-- In a real page, place it with fixed bottom-3 inset-x-3 to float over the content. -->
<div class="flex min-h-64 flex-col justify-end p-3">
	<Banner.Root variant="floating" bind:open>
		We use cookies to remember your theme and to see which pages people read. Nothing is sold or
		shared. Read our <Link.Root href="#banner">cookie policy</Link.Root>.
		{#snippet actions()}
			<Button.Root size="sm" onclick={() => choose('accepted')}>Accept all</Button.Root>
			<Button.Root size="sm" variant="ghost" onclick={() => choose('rejected')}>
				Reject all
			</Button.Root>
		{/snippet}
	</Banner.Root>
	{#if !open}
		<Button.Root variant="outline" class="mx-auto" onclick={() => (open = true)}>
			Show banner again
		</Button.Root>
	{/if}
</div>
