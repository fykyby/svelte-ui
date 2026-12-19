<script lang="ts">
	import type { ComponentProps } from 'svelte';
	import Label from '#lib/components/label/label.svelte';
	import { getField } from './context.svelte.js';

	let { ...restProps }: ComponentProps<typeof Label> = $props();
	const field = getField();
</script>

<Label for={field?.id} id={field?.labelId} data-slot="field-label" {...restProps} />
