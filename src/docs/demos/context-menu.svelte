<script lang="ts">
	import { ContextMenu } from '#lib';
	import CopyIcon from '@lucide/svelte/icons/copy';
	import DownloadIcon from '@lucide/svelte/icons/download';
	import TrashIcon from '@lucide/svelte/icons/trash-2';

	let favorite = $state(false);
</script>

<!-- tabindex lets the keyboard reach the image, then the menu key or Shift+F10 opens the menu. -->
<ContextMenu.Root>
	<ContextMenu.Trigger tabindex={0} class="w-full max-w-sm rounded-card focus-ring">
		<img
			src="/demo/post-1.svg"
			alt="Album cover. Right-click for options."
			class="aspect-3/2 w-full rounded-card object-cover"
		/>
	</ContextMenu.Trigger>
	<ContextMenu.Content class="w-56">
		<ContextMenu.Item>
			<CopyIcon /> Copy <ContextMenu.Shortcut>⌘C</ContextMenu.Shortcut>
		</ContextMenu.Item>
		<ContextMenu.Item><DownloadIcon /> Download</ContextMenu.Item>
		<ContextMenu.Sub>
			<ContextMenu.SubTrigger>Move to</ContextMenu.SubTrigger>
			<ContextMenu.SubContent class="w-44">
				<ContextMenu.Item>Archive</ContextMenu.Item>
				<ContextMenu.Item>Shared</ContextMenu.Item>
			</ContextMenu.SubContent>
		</ContextMenu.Sub>
		<ContextMenu.Separator />
		<ContextMenu.CheckboxItem bind:checked={favorite}>Favorite</ContextMenu.CheckboxItem>
		<ContextMenu.Separator />
		<ContextMenu.Item variant="destructive"><TrashIcon /> Delete</ContextMenu.Item>
	</ContextMenu.Content>
</ContextMenu.Root>
