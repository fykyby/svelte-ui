<script lang="ts">
	import { Link, Posts, type Post } from '#lib';
	import ArrowRightIcon from '@lucide/svelte/icons/arrow-right';

	const openings: Post[] = [
		{
			title: 'Product designer',
			href: '#posts/designer',
			description: 'Shape the components and the docs, from tokens to the last hover state.',
			details: ['$120,000 USD', 'Remote']
		},
		{
			title: 'Svelte developer',
			href: '#posts/svelte',
			description: 'Build accessible components on Bits UI and keep them fast in large apps.',
			details: ['$135,000 USD', 'Berlin or remote']
		},
		{
			title: 'Developer advocate',
			href: '#posts/advocate',
			description: 'Write guides and demos, and bring what you hear from users back to the team.',
			details: ['$110,000 USD', 'Remote']
		}
	];
</script>

<Posts.Root
	variant="list"
	title="Join the team"
	description="Posts without images make a list of job openings, releases or events."
	posts={openings}
>
	{#snippet actions()}
		<Link.Root href="#posts" class="inline-flex items-center gap-1">
			View all openings <ArrowRightIcon class="size-4" />
		</Link.Root>
	{/snippet}
</Posts.Root>
