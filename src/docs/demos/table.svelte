<script lang="ts">
	import { Table } from '#lib';

	const plans = [
		{ name: 'Starter', seats: '1', price: '$0' },
		{ name: 'Team', seats: 'Up to 10', price: '$12' },
		{ name: 'Business', seats: 'Unlimited', price: '$29' }
	];
</script>

<div class="w-full max-w-lg overflow-hidden rounded-card glass">
	<Table.Root>
		<Table.Header>
			<Table.Row>
				<Table.Head>Plan</Table.Head>
				<Table.Head>Seats</Table.Head>
				<Table.Head class="text-right">Price / month</Table.Head>
			</Table.Row>
		</Table.Header>
		<Table.Body>
			{#each plans as plan (plan.name)}
				<Table.Row>
					<Table.Cell class="font-medium">{plan.name}</Table.Cell>
					<Table.Cell>{plan.seats}</Table.Cell>
					<Table.Cell class="text-right tabular-nums">{plan.price}</Table.Cell>
				</Table.Row>
			{/each}
		</Table.Body>
	</Table.Root>
</div>
