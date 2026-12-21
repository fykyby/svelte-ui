<script lang="ts">
	import { Pagination, Strings } from '#lib';

	const german = {
		pagination: 'Seitennavigation',
		previous: 'Zurück',
		next: 'Weiter',
		previousPage: 'Vorherige Seite',
		nextPage: 'Nächste Seite',
		page: (page: number) => `Seite ${page}`,
		pageOf: (page: number, total: number) => `Seite ${page} von ${total}`
	};

	let page = $state(1);
</script>

<!-- In an app, wrap the root layout's content in the provider. -->
<Strings.Provider strings={german}>
	<Pagination.Root count={60} perPage={10} bind:page />
</Strings.Provider>
