<script lang="ts">
	import { Steps, type Step } from '#lib';

	const steps: Step[] = [
		{
			title: 'Connect your repository',
			description: 'Pick a repository from GitHub or GitLab. We detect the framework for you.',
			image: '/demo/post-1.svg'
		},
		{
			title: 'Set your environment',
			description: 'Add secrets and choose a region. Every branch gets its own preview.',
			image: '/demo/post-2.svg'
		},
		{
			title: 'Push to deploy',
			description: 'Each push builds and ships in under a minute, with instant rollbacks.',
			image: '/demo/post-3.svg'
		}
	];
</script>

<Steps.Root
	eyebrow="How it works"
	title="From commit to production in three steps"
	description="No build servers to manage and nothing to configure twice."
	{steps}
/>
