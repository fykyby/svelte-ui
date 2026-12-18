<script lang="ts" generics="TData">
	import {
		type Column,
		type ColumnDef,
		type PaginationState,
		type SortingState,
		type Table as TanstackTable,
		getCoreRowModel,
		getFilteredRowModel,
		getPaginationRowModel,
		getSortedRowModel
	} from '@tanstack/table-core';
	import { untrack, type Snippet } from 'svelte';
	import SearchIcon from '@lucide/svelte/icons/search';
	import ChevronLeftIcon from '@lucide/svelte/icons/chevron-left';
	import ChevronRightIcon from '@lucide/svelte/icons/chevron-right';
	import { createSvelteTable } from './create-svelte-table.svelte.js';
	import FlexRender from './flex-render.svelte';
	import * as Table from '#lib/components/table/index.js';
	import { Input } from '#lib/components/input/index.js';
	import { Button } from '#lib/components/button/index.js';
	import { cn } from '#lib/utils.js';

	type Props = {
		/** Rows to display. */
		data: TData[];
		/** TanStack column definitions. Use `renderComponent(DataTableSortHeader, …)` for sortable headers. */
		columns: ColumnDef<TData, any>[]; // eslint-disable-line @typescript-eslint/no-explicit-any
		/** Show a global search input above the table. */
		searchable?: boolean;
		searchPlaceholder?: string;
		/** Rows per page. Set to 0 to disable pagination. */
		pageSize?: number;
		/** Extra toolbar content (filters, actions), rendered right of the search box. */
		toolbar?: Snippet<[TanstackTable<TData>]>;
		/** Rendered when there are no rows. */
		empty?: Snippet;
		class?: string;
	};

	let {
		data,
		columns,
		searchable = true,
		searchPlaceholder = 'Search…',
		pageSize = 10,
		toolbar,
		empty,
		class: className
	}: Props = $props();

	let sorting = $state<SortingState>([]);

	// Only the sorted column carries aria-sort. TanStack calls every data column sortable, even
	// one with no sort button, so "none" on the rest would be misleading.
	function ariaSort(column: Column<TData, unknown>) {
		const dir = column.getIsSorted();
		return dir === 'asc' ? 'ascending' : dir === 'desc' ? 'descending' : undefined;
	}
	let globalFilter = $state('');
	let pagination = $state<PaginationState>({
		pageIndex: 0,
		pageSize: untrack(() => pageSize) || 10
	});

	const paginated = $derived(pageSize > 0);

	const table = createSvelteTable({
		get data() {
			return data;
		},
		get columns() {
			return columns;
		},
		state: {
			get sorting() {
				return sorting;
			},
			get globalFilter() {
				return globalFilter;
			},
			get pagination() {
				return pagination;
			}
		},
		onSortingChange: (u) => (sorting = typeof u === 'function' ? u(sorting) : u),
		onGlobalFilterChange: (u: string | ((old: string) => string)) =>
			(globalFilter = typeof u === 'function' ? u(globalFilter) : u),
		onPaginationChange: (u) => (pagination = typeof u === 'function' ? u(pagination) : u),
		getCoreRowModel: getCoreRowModel(),
		getSortedRowModel: getSortedRowModel(),
		getFilteredRowModel: getFilteredRowModel(),
		get getPaginationRowModel() {
			return paginated ? getPaginationRowModel() : undefined;
		}
	});
</script>

<div data-slot="data-table" class={cn('flex flex-col gap-4', className)}>
	{#if searchable || toolbar}
		<div class="flex flex-wrap items-center gap-2">
			{#if searchable}
				<div class="relative w-full max-w-xs">
					<SearchIcon
						class="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-muted-foreground"
					/>
					<Input
						class="pl-10"
						placeholder={searchPlaceholder}
						bind:value={() => globalFilter, (v: string) => table.setGlobalFilter(v)}
					/>
				</div>
			{/if}
			{@render toolbar?.(table)}
		</div>
	{/if}

	<div class="overflow-hidden rounded-card glass">
		<Table.Root>
			<Table.Header>
				{#each table.getHeaderGroups() as headerGroup (headerGroup.id)}
					<Table.Row>
						{#each headerGroup.headers as header (header.id)}
							<!-- aria-sort tells screen readers which column is sorted, and which way. -->
							<Table.Head colspan={header.colSpan} aria-sort={ariaSort(header.column)}>
								{#if !header.isPlaceholder}
									<FlexRender
										content={header.column.columnDef.header}
										context={header.getContext()}
									/>
								{/if}
							</Table.Head>
						{/each}
					</Table.Row>
				{/each}
			</Table.Header>
			<Table.Body>
				{#each table.getRowModel().rows as row (row.id)}
					<Table.Row data-state={row.getIsSelected() && 'selected'}>
						{#each row.getVisibleCells() as cell (cell.id)}
							<Table.Cell>
								<FlexRender content={cell.column.columnDef.cell} context={cell.getContext()} />
							</Table.Cell>
						{/each}
					</Table.Row>
				{:else}
					<Table.Row>
						<Table.Cell colspan={columns.length} class="h-24 text-center text-muted-foreground">
							{#if empty}{@render empty()}{:else}No results.{/if}
						</Table.Cell>
					</Table.Row>
				{/each}
			</Table.Body>
		</Table.Root>
	</div>

	{#if paginated}
		<div class="flex items-center justify-between gap-2 px-1 text-subhead text-muted-foreground">
			<span>
				{table.getFilteredRowModel().rows.length} row(s)
			</span>
			<div class="flex items-center gap-2">
				<span class="mr-1 tabular-nums">
					Page {table.getState().pagination.pageIndex + 1} of {Math.max(table.getPageCount(), 1)}
				</span>
				<Button
					variant="outline"
					size="icon-sm"
					aria-label="Previous page"
					disabled={!table.getCanPreviousPage()}
					onclick={() => table.previousPage()}
				>
					<ChevronLeftIcon />
				</Button>
				<Button
					variant="outline"
					size="icon-sm"
					aria-label="Next page"
					disabled={!table.getCanNextPage()}
					onclick={() => table.nextPage()}
				>
					<ChevronRightIcon />
				</Button>
			</div>
		</div>
	{/if}
</div>
