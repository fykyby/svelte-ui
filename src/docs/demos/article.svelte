<script lang="ts">
	import { Article } from '#lib';
	import CircleCheckIcon from '@lucide/svelte/icons/circle-check';

	const topics = [
		[
			'Tokens.',
			'Every color, radius and shadow comes from one theme file, so a change lands everywhere.'
		],
		[
			'Surfaces.',
			'Cards, overlays and inputs share three solid surfaces that work in light and dark.'
		],
		['Motion.', 'Two easings and a handful of durations keep every transition feeling related.']
	];
</script>

<Article.Root
	eyebrow="Design notes"
	title="Why the kit feels calm"
	description="A small set of rules, applied everywhere, does more for a product than any single clever component."
>
	<p>
		Most interfaces feel busy because each screen makes its own choices. A slightly different gap
		here, a new shade of gray there. None of it is wrong on its own, but together it reads as noise.
		The kit starts from the opposite end: decide once, then reuse.
	</p>
	<ul class="flex list-none flex-col gap-4 pl-0">
		{#each topics as [name, text] (name)}
			<li class="m-0 flex gap-3 pl-0">
				<CircleCheckIcon class="mt-1 size-5 shrink-0 text-primary-text" aria-hidden="true" />
				<span><strong>{name}</strong> {text}</span>
			</li>
		{/each}
	</ul>
	<p>
		The result is a page where nothing asks for attention it hasn't earned. Your content does the
		talking, and the interface stays out of the way.
	</p>
</Article.Root>
