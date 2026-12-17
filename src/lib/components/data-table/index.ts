import Root from './data-table.svelte';
import SortHeader from './data-table-sort-header.svelte';

// Helpers for custom cells: render a component or snippet inside a column.
export { renderComponent, renderSnippet } from './render-helpers.js';
export type { ColumnDef } from '@tanstack/table-core';

export {
	Root,
	SortHeader,
	//
	Root as DataTable,
	SortHeader as DataTableSortHeader
};
