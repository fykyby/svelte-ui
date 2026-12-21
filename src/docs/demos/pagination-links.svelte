<script lang="ts">
	import { Pagination } from '#lib';

	// In an app, read the page from the address: Number(page.url.searchParams.get('page') ?? 1)
	let page = $state(3);
</script>

<Pagination.Root count={80} perPage={10} bind:page href={(n) => `?page=${n}#pagination`} />
