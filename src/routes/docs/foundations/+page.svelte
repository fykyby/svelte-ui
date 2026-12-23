<script lang="ts">
	import DocsPage from '../../../docs/docs-page.svelte';
	import { foundations } from '../../../docs/nav.js';
	import Foundations from '../../../docs/foundations.svelte';
</script>

<DocsPage
	title="Foundations"
	description="Design tokens shared by every component."
	headings={foundations.map(([id, title]) => ({ id, title }))}
>
	<Foundations />
</DocsPage>
