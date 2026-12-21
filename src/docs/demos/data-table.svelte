<script lang="ts">
	import { Badge, DataTable, type ColumnDef } from '#lib';
	import { createRawSnippet } from 'svelte';

	type Payment = {
		id: string;
		customer: string;
		email: string;
		status: 'paid' | 'pending' | 'failed';
		amount: number;
	};

	const names = [
		'Ada Lovelace',
		'Grace Hopper',
		'Alan Turing',
		'Katherine Johnson',
		'Linus Torvalds',
		'Margaret Hamilton',
		'Dennis Ritchie',
		'Barbara Liskov',
		'Ken Thompson',
		'Radia Perlman',
		'John McCarthy',
		'Frances Allen'
	];
	const statuses = ['paid', 'pending', 'failed'] as const;
	const data: Payment[] = names.map((customer, i) => ({
		id: `INV-${1040 + i}`,
		customer,
		email: customer.toLowerCase().replace(' ', '.') + '@example.com',
		status: statuses[(i * 7) % 3],
		amount: Math.round(((i * 37) % 23) * 41.5 + 49)
	}));

	const statusVariant = { paid: 'success', pending: 'outline', failed: 'destructive' } as const;

	const amountCell = createRawSnippet<[{ value: string }]>((params) => ({
		render: () => `<div class="text-right font-medium tabular-nums">${params().value}</div>`
	}));

	let selected = $state<string[]>([]);

	const columns: ColumnDef<Payment>[] = [
		{ accessorKey: 'id', header: 'Invoice' },
		{
			accessorKey: 'customer',
			header: ({ column }) =>
				DataTable.renderComponent(DataTable.SortHeader, { column, label: 'Customer' })
		},
		{ accessorKey: 'email', header: 'Email' },
		{
			accessorKey: 'status',
			header: 'Status',
			cell: ({ row }) =>
				DataTable.renderComponent(Badge.Root, {
					variant: statusVariant[row.original.status],
					children: createRawSnippet(() => ({
						render: () => `<span>${row.original.status}</span>`
					}))
				})
		},
		{
			accessorKey: 'amount',
			header: ({ column }) =>
				DataTable.renderComponent(DataTable.SortHeader, { column, label: 'Amount' }),
			cell: ({ row }) =>
				DataTable.renderSnippet(amountCell, {
					value: new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(
						row.original.amount
					)
				})
		}
	];
</script>

<DataTable.Root
	class="w-full"
	{data}
	{columns}
	pageSize={5}
	searchPlaceholder="Search payments…"
	getRowId={(payment: Payment) => payment.id}
	selectable
	bind:selected
/>
