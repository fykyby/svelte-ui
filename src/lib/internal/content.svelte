<script lang="ts">
	import type { Content } from '#lib/utils.js';

	let { value }: { value: Content } = $props();
</script>

<!-- Renders a Content prop: the string itself, or the snippet. -->
{#if typeof value === 'string'}{value}{:else}{@render value()}{/if}
