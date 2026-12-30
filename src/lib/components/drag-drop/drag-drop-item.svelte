<script lang="ts">
	import type { Snippet } from 'svelte';
	import { setDragItem, type DragItemApi } from './context.svelte.js';

	let { api, children }: { api: DragItemApi; children: Snippet } = $props();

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
</script>

<!-- Internal: tells a Handle which item it is in. -->
{@render children()}
