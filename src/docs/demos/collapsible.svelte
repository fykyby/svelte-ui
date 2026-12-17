<script lang="ts">
	import { Button, Collapsible } from '#lib';
	import ChevronsUpDownIcon from '@lucide/svelte/icons/chevrons-up-down';

	const files = ['package.json', 'src/app.css', 'src/routes/+page.svelte'];
	let open = $state(false);
</script>

<Collapsible.Root bind:open class="w-full max-w-sm">
	<div class="flex items-center justify-between gap-3 pb-2 pl-4">
		<span class="text-subhead font-medium">3 files changed</span>
		<Collapsible.Trigger>
			{#snippet child({ props })}
				<Button.Root {...props} variant="ghost" size="icon-sm" aria-label="Show all files">
					<ChevronsUpDownIcon />
				</Button.Root>
			{/snippet}
		</Collapsible.Trigger>
	</div>
	<div class="flex h-10 items-center rounded-control glass-thin px-4 font-mono text-footnote">
		{files[0]}
	</div>
	<!-- pt-2 instead of a gap on Root: the space folds away with the content. -->
	<Collapsible.Content class="flex flex-col gap-2 pt-2">
		{#each files.slice(1) as file (file)}
			<div class="flex h-10 items-center rounded-control glass-thin px-4 font-mono text-footnote">
				{file}
			</div>
		{/each}
	</Collapsible.Content>
</Collapsible.Root>
