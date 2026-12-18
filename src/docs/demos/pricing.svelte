<script lang="ts">
	import { Pricing, type Plan } from '#lib';

	const plans: Plan[] = [
		{
			name: 'Personal',
			price: '$29',
			period: '/month',
			description: 'For when you are just getting started.',
			features: ['25 products', 'Up to 10,000 subscribers', 'Basic analytics', 'Email support'],
			action: 'Get started',
			href: '#pricing'
		},
		{
			name: 'Team',
			price: '$99',
			period: '/month',
			description: 'For a business that is growing fast.',
			features: [
				'Unlimited products',
				'Up to 100,000 subscribers',
				'Advanced analytics',
				'Priority support',
				'Marketing automations'
			],
			action: 'Get started',
			href: '#pricing',
			featured: true,
			badge: 'Most popular'
		},
		{
			name: 'Enterprise',
			price: 'Custom',
			description: 'For large teams with their own requirements.',
			features: [
				'Everything in Team',
				'Single sign-on',
				'Custom integrations',
				'Dedicated manager'
			],
			action: 'Contact sales',
			href: '#pricing'
		}
	];
</script>

<Pricing.Root
	eyebrow="Pricing"
	title="Choose the right plan for you"
	description="Every plan includes the full kit. Upgrade or cancel at any time."
	{plans}
/>
