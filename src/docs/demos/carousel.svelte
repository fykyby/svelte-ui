<script lang="ts">
	import { Carousel, Heading, Text } from '#lib';

	const guides = [
		{
			title: 'Plan your first release',
			description: 'Set goals, scope the work and pick a date the team can hit.',
			image: '/demo/post-1.svg'
		},
		{
			title: 'Design with tokens',
			description: 'One set of colors, sizes and radii keeps every screen consistent.',
			image: '/demo/post-2.svg'
		},
		{
			title: 'Ship behind a flag',
			description: 'Turn a feature on for a few people first, then for everyone.',
			image: '/demo/post-3.svg'
		},
		{
			title: 'Measure what matters',
			description: 'Track the numbers that show whether a change helped.',
			image: '/demo/post-4.svg'
		},
		{
			title: 'Write release notes',
			description: 'Tell people what changed and why it matters to them.',
			image: '/demo/post-5.svg'
		}
	];
</script>

<Carousel.Root aria-label="Guides" class="w-full">
	<Carousel.Content>
		{#each guides as guide (guide.title)}
			<Carousel.Item class="sm:basis-1/2 lg:basis-1/3">
				<article class="flex h-full flex-col gap-6 overflow-hidden rounded-card glass">
					<img src={guide.image} alt="" class="aspect-3/2 w-full bg-fill object-cover" />
					<!-- Title and description as on a Posts card. -->
					<div class="flex flex-col gap-3 px-(--card-padding) pb-(--card-padding)">
						<Heading.Root level={3} size="headline">{guide.title}</Heading.Root>
						<Text.Root size="subhead" muted class="leading-relaxed">{guide.description}</Text.Root>
					</div>
				</article>
			</Carousel.Item>
		{/each}
	</Carousel.Content>
	<div class="mt-6 flex items-center justify-between">
		<Carousel.Dots />
		<div class="flex gap-2">
			<Carousel.Previous />
			<Carousel.Next />
		</div>
	</div>
</Carousel.Root>
