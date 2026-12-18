<script lang="ts">
	import { Faq, type Question } from '#lib';

	const questions: Question[] = [
		{
			question: 'Does it work with my existing Tailwind setup?',
			answer: 'Yes. Import the theme after Tailwind and the components pick up its tokens.'
		},
		{
			question: 'Can I change the colors and radius?',
			answer:
				'Every color, radius and shadow is a CSS variable in theme.css. Change one and it updates everywhere.'
		},
		{
			question: 'Is dark mode included?',
			answer:
				'Yes. Every component is designed for both, and the theme toggle switches between them.'
		},
		{
			question: 'Are the components accessible?',
			answer:
				'Interactive parts are built on Bits UI, which follows the WAI-ARIA patterns for keyboard and screen readers.'
		},
		{
			question: 'Can I use it in a commercial project?',
			answer: 'Yes. It is MIT licensed, so you can use it anywhere.'
		}
	];
</script>

<Faq.Root
	title="Frequently asked questions"
	description="Everything you need to know before you install the kit."
	{questions}
/>
