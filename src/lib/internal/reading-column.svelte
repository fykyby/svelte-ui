<script lang="ts">
	import type { Snippet } from 'svelte';

	let { children }: { children: Snippet } = $props();
</script>

<!-- One reading-width column in the middle of a section, like an article page. Article and FAQ
     both use it, so their single-column layouts line up. -->
<div class="mx-auto max-w-(--reading-width)">
	{@render children()}
</div>
