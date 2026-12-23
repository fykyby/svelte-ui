<script lang="ts">
	import { Badge, Card, Features, type Feature } from '#lib';
	import CloudUploadIcon from '@lucide/svelte/icons/cloud-upload';
	import LockIcon from '@lucide/svelte/icons/lock';
	import DatabaseIcon from '@lucide/svelte/icons/database';

	const features: Feature[] = [
		{
			icon: CloudUploadIcon,
			title: 'Push to deploy',
			description: 'Every push to main builds and ships. Every branch gets its own preview URL.'
		},
		{
			icon: LockIcon,
			title: 'SSL certificates',
			description: 'Certificates are issued and renewed for every domain, without any setup.'
		},
		{
			icon: DatabaseIcon,
			title: 'Database backups',
			description: 'Daily snapshots, kept for 30 days and restored in one click.'
		}
	];

	const deployments = [
		{ name: 'mobile-api', meta: 'Deployed 3m ago', production: true },
		{ name: 'mobile-app', meta: 'Building · 1m 32s', production: false },
		{ name: 'relay-service', meta: 'Deployed 3h ago', production: true },
		{ name: 'android-app', meta: 'Deployed 12d ago', production: false }
	];
</script>

<Features.Root
	variant="media"
	eyebrow="Deploy faster"
	title="A better workflow"
	description="Pair a list of features with a screenshot or a live component. Add reverse to put it on the left."
	{features}
>
	{#snippet media()}
		<Card.Root>
			<Card.Header>
				<Card.Title>Deployments</Card.Title>
			</Card.Header>
			<Card.Content>
				<ul class="flex flex-col divide-y">
					{#each deployments as deployment (deployment.name)}
						<li class="flex items-center justify-between gap-4 py-3 first:pt-0 last:pb-0">
							<div class="flex flex-col">
								<span class="text-subhead font-medium">{deployment.name}</span>
								<span class="text-footnote text-muted-foreground">{deployment.meta}</span>
							</div>
							<Badge.Root variant={deployment.production ? 'default' : 'secondary'}>
								{deployment.production ? 'Production' : 'Preview'}
							</Badge.Root>
						</li>
					{/each}
				</ul>
			</Card.Content>
		</Card.Root>
	{/snippet}
</Features.Root>
