<script lang="ts">
	import { Button, Tooltip } from '#lib';
	import PlusIcon from '@lucide/svelte/icons/plus';
</script>

<!-- Tooltips need a <Tooltip.Provider> around the app (see the root layout). -->
<div class="flex items-center gap-3">
	<Tooltip.Root>
		<Tooltip.Trigger>
			{#snippet child({ props })}
				<Button.Root variant="outline" {...props}>Hover me</Button.Root>
			{/snippet}
		</Tooltip.Trigger>
		<Tooltip.Content>Tooltips explain icons and actions</Tooltip.Content>
	</Tooltip.Root>
	<Tooltip.Root>
		<Tooltip.Trigger>
			{#snippet child({ props })}
				<Button.Root variant="secondary" size="icon" aria-label="Add item" {...props}>
					<PlusIcon />
				</Button.Root>
			{/snippet}
		</Tooltip.Trigger>
		<Tooltip.Content side="bottom">Add item</Tooltip.Content>
	</Tooltip.Root>
</div>
