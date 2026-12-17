<script lang="ts">
	import { Tree } from '#lib';
	import FolderIcon from '@lucide/svelte/icons/folder';
	import FileIcon from '@lucide/svelte/icons/file';

	let selected = $state('button.svelte');
</script>

<!-- Arrow keys move and open folders; Enter or Space selects. -->
<Tree.Root aria-label="Files" bind:selected class="w-full max-w-xs">
	<Tree.Item value="src" label="src" icon={FolderIcon} open>
		<Tree.Item value="components" label="components" icon={FolderIcon} open>
			<Tree.Item value="button.svelte" label="button.svelte" icon={FileIcon} />
			<Tree.Item value="card.svelte" label="card.svelte" icon={FileIcon} />
		</Tree.Item>
		<Tree.Item value="routes" label="routes" icon={FolderIcon}>
			<Tree.Item value="+page.svelte" label="+page.svelte" icon={FileIcon} />
			<Tree.Item value="+layout.svelte" label="+layout.svelte" icon={FileIcon} />
		</Tree.Item>
		<Tree.Item value="app.css" label="app.css" icon={FileIcon} />
	</Tree.Item>
	<Tree.Item value="package.json" label="package.json" icon={FileIcon} />
	<Tree.Item value="README.md" label="README.md" icon={FileIcon} />
</Tree.Root>
