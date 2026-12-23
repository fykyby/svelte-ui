<script lang="ts">
	import GuidePage from '../../../../docs/guide-page.svelte';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
</script>

<GuidePage {...data} />
