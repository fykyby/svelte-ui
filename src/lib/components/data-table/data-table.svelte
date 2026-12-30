<script lang="ts" generics="TData">
	import {
		type Column,
		type ColumnDef,
		type PaginationState,
		type RowSelectionState,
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
	import { Checkbox } from '#lib/components/checkbox/index.js';
	import { Skeleton } from '#lib/components/skeleton/index.js';
	import { cn } from '#lib/utils.js';
	import { useStrings } from '#lib/components/strings/context.js';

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
		/** The data is on its way: shows placeholder rows, or fades the rows already there. */
		loading?: boolean;
		/** Add a checkbox to each row, and one in the header for all of them. */
		selectable?: boolean;
		/** Ids of the selected rows. */
		selected?: string[];
		/** A row's id. Defaults to its position in `data`: set it when the data can change. */
		getRowId?: (row: TData) => string;
		/** Extra toolbar content (filters, actions), rendered right of the search box. */
		toolbar?: Snippet<[TanstackTable<TData>]>;
		/** Rendered when there are no rows. */
		empty?: Snippet;
		id?: string;
		class?: string;
	};

	let {
		data,
		columns,
		searchable = true,
		searchPlaceholder,
		pageSize = 10,
		loading = false,
		selectable = false,
		selected = $bindable([]),
		getRowId,
		toolbar,
		empty,
		id,
		class: className
	}: Props = $props();

	const strings = useStrings();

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
	const columnCount = $derived(columns.length + (selectable ? 1 : 0));

	const rowSelection = $derived<RowSelectionState>(
		Object.fromEntries(selected.map((id) => [id, true]))
	);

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
			},
			get rowSelection() {
				return rowSelection;
			}
		},
		get getRowId() {
			return getRowId;
		},
		onRowSelectionChange: (u) => {
			const next = typeof u === 'function' ? u(rowSelection) : u;
			selected = Object.keys(next).filter((id) => next[id]);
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

	// Follow the prop when it changes. setPageSize keeps the first visible row on the page.
	$effect.pre(() => {
		const size = pageSize;
		untrack(() => {
			if (size > 0 && size !== pagination.pageSize) table.setPageSize(size);
		});
	});
</script>

<div {id} data-slot="data-table" class={cn('flex flex-col gap-4', className)}>
	{#if searchable || toolbar}
		<div class="flex flex-wrap items-center gap-3">
			{#if searchable}
				<div class="relative w-full max-w-xs">
					<SearchIcon
						class="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-muted-foreground"
					/>
					<Input
						class="pl-10"
						type="search"
						placeholder={searchPlaceholder ?? strings.search}
						aria-label={searchPlaceholder ?? strings.search}
						bind:value={() => globalFilter, (v: string) => table.setGlobalFilter(v)}
					/>
				</div>
			{/if}
			{@render toolbar?.(table)}
		</div>
	{/if}

	<div class="overflow-hidden rounded-card glass" aria-busy={loading || undefined}>
		<Table.Root>
			<Table.Header>
				{#each table.getHeaderGroups() as headerGroup (headerGroup.id)}
					<Table.Row>
						{#if selectable}
							<Table.Head class="w-0 pr-0">
								{#if headerGroup.depth === table.getHeaderGroups().length - 1}
									<Checkbox
										aria-label={strings.selectAll}
										disabled={!table.getFilteredRowModel().rows.length}
										bind:checked={
											() => table.getIsAllRowsSelected(), (v) => table.toggleAllRowsSelected(v)
										}
										bind:indeterminate={() => table.getIsSomeRowsSelected(), () => {}}
									/>
								{/if}
							</Table.Head>
						{/if}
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
			<Table.Body
				class={cn(
					'transition-opacity duration-200 ease-glass',
					loading && data.length && 'opacity-40'
				)}
			>
				{#each table.getRowModel().rows as row (row.id)}
					<Table.Row data-state={row.getIsSelected() && 'selected'}>
						{#if selectable}
							<Table.Cell class="w-0 pr-0">
								<Checkbox
									aria-label={strings.selectRow}
									disabled={!row.getCanSelect()}
									bind:checked={() => row.getIsSelected(), (v) => row.toggleSelected(v)}
								/>
							</Table.Cell>
						{/if}
						{#each row.getVisibleCells() as cell (cell.id)}
							<Table.Cell>
								<FlexRender content={cell.column.columnDef.cell} context={cell.getContext()} />
							</Table.Cell>
						{/each}
					</Table.Row>
				{:else}
					{#if loading}
						{#each { length: Math.min(pageSize || 5, 10) }, i (i)}
							<Table.Row>
								{#each { length: columnCount }, c (c)}
									<!-- A line of text's height, so the table keeps its size when the rows arrive. -->
									<Table.Cell><Skeleton class="my-0.5 h-4 rounded-control" /></Table.Cell>
								{/each}
							</Table.Row>
						{/each}
					{:else}
						<Table.Row>
							<Table.Cell colspan={columnCount} class="h-24 text-center text-muted-foreground">
								{#if empty}{@render empty()}{:else}{strings.noResults}{/if}
							</Table.Cell>
						</Table.Row>
					{/if}
				{/each}
			</Table.Body>
		</Table.Root>
	</div>

	{#if paginated || selectable}
		<div
			class="flex min-h-8 items-center justify-between gap-3 px-1 text-subhead text-muted-foreground"
		>
			<span role="status">
				{#if loading && !data.length}{strings.loading}{:else if selected.length}{strings.selectedCount(
						selected.length,
						data.length
					)}{:else}{strings.rowCount(table.getFilteredRowModel().rows.length)}{/if}
			</span>
			{#if paginated}<div class="flex items-center gap-3">
					<span class="tabular-nums">
						{strings.pageOf(
							table.getState().pagination.pageIndex + 1,
							Math.max(table.getPageCount(), 1)
						)}
					</span>
					<Button
						variant="outline"
						size="icon-sm"
						aria-label={strings.previousPage}
						disabled={!table.getCanPreviousPage()}
						onclick={() => table.previousPage()}
					>
						<ChevronLeftIcon />
					</Button>
					<Button
						variant="outline"
						size="icon-sm"
						aria-label={strings.nextPage}
						disabled={!table.getCanNextPage()}
						onclick={() => table.nextPage()}
					>
						<ChevronRightIcon />
					</Button>
				</div>{/if}
		</div>
	{/if}
</div>
