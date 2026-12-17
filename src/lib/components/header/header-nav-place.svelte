<script lang="ts">
	import type { Snippet } from 'svelte';
	import { setHeaderNavPlace, type HeaderNavPlace } from './context.svelte.js';

	let { place, children }: { place: HeaderNavPlace; children?: Snippet } = $props();

	setHeaderNavPlace(() => place);
</script>

<!-- Internal: tells the links inside which copy of Header.Nav they're in. -->
{@render children?.()}
