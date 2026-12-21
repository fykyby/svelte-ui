<script lang="ts">
	import { Article } from '#lib';
	import CloudUploadIcon from '@lucide/svelte/icons/cloud-upload';
	import LockIcon from '@lucide/svelte/icons/lock';
	import DatabaseIcon from '@lucide/svelte/icons/database';

	const features = [
		{
			icon: CloudUploadIcon,
			name: 'Push to deploy.',
			text: 'Every push to main builds and ships on its own.'
		},
		{
			icon: LockIcon,
			name: 'SSL certificates.',
			text: 'Issued and renewed for every domain you add.'
		},
		{
			icon: DatabaseIcon,
			name: 'Database backups.',
			text: 'Taken nightly and kept for thirty days.'
		}
	];
</script>

<Article.Root
	variant="split"
	eyebrow="Deploy faster"
	title="A better workflow"
	description="Spend your time on the product, not on the pipeline that ships it."
>
	<p>
		Connect a repository and the rest is set up for you: previews for every branch, production for
		main, and logs you can actually read when something goes wrong.
	</p>
	<ul class="flex list-none flex-col gap-4 pl-0">
		{#each features as feature (feature.name)}
			<li class="m-0 flex gap-3 pl-0">
				<feature.icon class="mt-1 size-5 shrink-0 text-primary-text" aria-hidden="true" />
				<span>
					<strong>{feature.name}</strong>
					{feature.text}
				</span>
			</li>
		{/each}
	</ul>
	<p>
		When you're ready for more, add a custom domain, invite your team and set up alerts. Nothing to
		migrate, nothing to rebuild.
	</p>
	{#snippet media()}
		<img src="/demo/post-1.svg" alt="" class="aspect-4/3 w-full rounded-card object-cover" />
	{/snippet}
</Article.Root>
