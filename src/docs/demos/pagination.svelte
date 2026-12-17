<script lang="ts">
	import { Pagination, Text } from '#lib';

	let page = $state(1);
</script>

<div class="flex w-full flex-col items-center gap-4">
	<Pagination.Root count={120} perPage={10} bind:page />
	<Text.Root size="footnote" muted>
		Showing results {(page - 1) * 10 + 1}–{page * 10} of 120
	</Text.Root>
</div>
