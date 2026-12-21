<script lang="ts">
	import type { Snippet } from 'svelte';
	import { provideStrings, type Strings } from './context.js';

	type Props = {
		/** The text to replace. Anything left out stays in English. */
		strings: Partial<Strings>;
		children?: Snippet;
	};

	let { strings, children }: Props = $props();

	provideStrings(() => strings);
</script>

<!-- Replaces the text the kit writes itself, for everything inside. Put it in the root layout. -->
{@render children?.()}
