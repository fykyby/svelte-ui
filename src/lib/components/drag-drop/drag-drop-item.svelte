<script lang="ts">
	import { untrack, type Snippet } from 'svelte';
	import { setDragItem, type DragListItemApi } from './context.svelte.js';

	let { api, children }: { api: DragListItemApi; children: Snippet } = $props();

	// Read through the prop, so a handle always sees the item's current label.
	setDragItem({
		get label() {
			return api.label;
		},
		get disabled() {
			return api.disabled;
		},
		get hintId() {
			return api.hintId;
		},
		onKeydown: (e) => api.onKeydown(e),
		addHandle: () => api.addHandle()
	});

	// Runs after the effects of the handles inside. Untracked: it changes the list's count.
	$effect(() => untrack(() => api.addItem()));
</script>

<!-- Internal: tells a Handle which item it is in. -->
{@render children()}
