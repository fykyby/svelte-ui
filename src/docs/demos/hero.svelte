<script lang="ts">
	import { Badge, Button, Hero } from '#lib';
	import ArrowRightIcon from '@lucide/svelte/icons/arrow-right';
</script>

<Hero.Root
	title="Build beautiful Svelte products, faster"
	description="A UI kit for apps and websites. Accessible primitives, data-heavy app components and ready-made marketing sections, all sharing one set of design tokens."
>
	{#snippet eyebrow()}
		<Badge.Root variant="secondary">v0.1 is out →</Badge.Root>
	{/snippet}
	{#snippet actions()}
		<Button.Root size="lg">Get started <ArrowRightIcon data-icon="inline-end" /></Button.Root>
		<Button.Root size="lg" variant="outline">View on GitHub</Button.Root>
	{/snippet}
</Hero.Root>
