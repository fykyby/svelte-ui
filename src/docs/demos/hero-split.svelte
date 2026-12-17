<script lang="ts">
	import { Button, Hero, StatCard } from '#lib';
</script>

<Hero.Root
	variant="split"
	tone="muted"
	eyebrow="Analytics"
	title="Know your numbers"
	description="Use the split variant to pair your pitch with a product shot, illustration or live component."
>
	{#snippet actions()}
		<Button.Root size="lg">Start free trial</Button.Root>
		<Button.Root size="lg" variant="ghost">Book a demo</Button.Root>
	{/snippet}
	{#snippet media()}
		<div class="grid gap-4 sm:grid-cols-2">
			<StatCard.Root label="MRR" value="$18.4k" delta={12} />
			<StatCard.Root label="Signups" value="1,204" delta={4.3} />
			<StatCard.Root
				class="sm:col-span-2"
				label="Conversion"
				value="3.9%"
				delta={-0.4}
				caption="this week"
			/>
		</div>
	{/snippet}
</Hero.Root>
