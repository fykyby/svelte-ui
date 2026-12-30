<script lang="ts">
	import type { Column } from '@tanstack/table-core';
	import ArrowUpIcon from '@lucide/svelte/icons/arrow-up';
	import ArrowDownIcon from '@lucide/svelte/icons/arrow-down';
	import ArrowUpDownIcon from '@lucide/svelte/icons/arrow-up-down';
	import { Button } from '#lib/components/button/index.js';

	type Props = {
		// eslint-disable-next-line @typescript-eslint/no-explicit-any
		column: Column<any, unknown>;
		label: string;
		id?: string;
	};

	let { column, label, id }: Props = $props();
	const sorted = $derived(column.getIsSorted());
</script>

<Button
	{id}
	variant="ghost"
	size="sm"
	class="-ml-2.5 h-7 px-2.5 text-caption font-medium text-muted-foreground hover:text-foreground data-[sorted=true]:text-foreground"
	data-sorted={sorted ? 'true' : undefined}
	onclick={() => column.toggleSorting(sorted === 'asc')}
>
	{label}
	{#if sorted === 'asc'}
		<ArrowUpIcon />
	{:else if sorted === 'desc'}
		<ArrowDownIcon />
	{:else}
		<ArrowUpDownIcon class="opacity-50" />
	{/if}
</Button>
