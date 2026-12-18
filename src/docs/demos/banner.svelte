<script lang="ts">
	import { Banner, Button } from '#lib';

	let open = $state(true);
</script>

<div class="flex min-h-48 flex-col">
	<Banner.Root title="Svelte UI 1.0" href="#banner" dismissible bind:open>
		Sections, charts and a new theme. See what's new
	</Banner.Root>
	{#if !open}
		<Button.Root variant="outline" class="m-auto" onclick={() => (open = true)}>
			Show banner again
		</Button.Root>
	{/if}
</div>
