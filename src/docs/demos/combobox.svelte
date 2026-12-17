<script lang="ts">
	import { Combobox, Field } from '#lib';

	const countries = [
		'Argentina',
		'Australia',
		'Austria',
		'Belgium',
		'Brazil',
		'Canada',
		'Denmark',
		'Finland',
		'France',
		'Germany',
		'Ireland',
		'Italy',
		'Japan',
		'Mexico',
		'Netherlands',
		'Norway',
		'Poland',
		'Portugal',
		'Spain',
		'Sweden',
		'Switzerland',
		'United Kingdom',
		'United States'
	];
	let country = $state('');
	let search = $state('');
	// Combobox doesn't filter: narrow the list from what's typed. Clear the search once the list
	// has closed (onOpenChangeComplete), so the full list doesn't flash while it fades out.
	const matches = $derived(
		countries.filter((c) => c.toLowerCase().includes(search.trim().toLowerCase()))
	);
</script>

<div class="w-full max-w-sm">
	<Field.Root>
		<Field.Label>Country</Field.Label>
		<Combobox.Root
			type="single"
			bind:value={country}
			onOpenChangeComplete={(open) => {
				if (!open) search = '';
			}}
		>
			<Combobox.Input
				placeholder="Search countries"
				oninput={(e: Event & { currentTarget: HTMLInputElement }) =>
					(search = e.currentTarget.value)}
			/>
			<Combobox.Content>
				{#each matches as c (c)}
					<Combobox.Item value={c} label={c} />
				{:else}
					<Combobox.Empty>No countries found.</Combobox.Empty>
				{/each}
			</Combobox.Content>
		</Combobox.Root>
	</Field.Root>
</div>
