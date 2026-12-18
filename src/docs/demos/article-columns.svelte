<script lang="ts">
	import { Article, Button } from '#lib';
</script>

<Article.Root variant="columns" eyebrow="Deploy faster" title="A better workflow">
	<p>
		Connect a repository and the rest is set up for you. Every branch gets a preview, main goes to
		production, and each deploy keeps its own logs, so you can see exactly what changed and when.
	</p>
	<p>
		Rollbacks are one click. Pick any earlier deploy and it's live again in seconds, with no rebuild
		and no downtime for the people using your app.
	</p>
	<p>
		Custom domains, certificates and redirects live next to the code that needs them. Change them in
		a pull request and review them like everything else.
	</p>
	<p>
		When the team grows, invite people with the access they need and nothing more. Alerts go where
		your team already talks, not to another inbox.
	</p>
	{#snippet actions()}
		<Button.Root size="lg">Get started</Button.Root>
	{/snippet}
	{#snippet media()}
		<img src="/demo/post-2.svg" alt="" class="aspect-21/9 w-full rounded-card object-cover" />
	{/snippet}
</Article.Root>
