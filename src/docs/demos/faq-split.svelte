<script lang="ts">
	import { Faq, Link, type Question } from '#lib';

	const questions: Question[] = [
		{
			question: 'How long does setup take?',
			answer: 'A few minutes. Install the package, import the theme and start with any component.'
		},
		{
			question: 'Do I need to know Svelte 5?',
			answer:
				'It helps. Components use runes and snippets, and the docs show both in every example.'
		},
		{
			question: 'Can I copy a component into my project?',
			answer: 'Yes. Each one lives in its own folder with no hidden dependencies between them.'
		},
		{
			question: 'How do I report a bug?',
			answer: 'Open an issue with the steps to reproduce it and the browser you saw it in.'
		}
	];
</script>

<Faq.Root variant="split" expanded title="Frequently asked questions" {questions}>
	{#snippet description()}
		Can't find the answer you're looking for? Reach out to our
		<Link.Root href="#faq">support team</Link.Root>.
	{/snippet}
</Faq.Root>
