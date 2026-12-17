<script lang="ts">
	import { Accordion } from '#lib';

	const faq = [
		{
			q: 'Is it accessible?',
			a: 'Yes. Interactive primitives are built on Bits UI, which follows WAI-ARIA patterns.'
		},
		{ q: 'Can I theme it?', a: 'Every color, radius and font is a CSS variable in theme.css.' },
		{
			q: 'Does it support dark mode?',
			a: 'Yes, add the `dark` class to <html> (mode-watcher does this for you).'
		}
	];
</script>

<Accordion.Root type="single" class="w-full max-w-lg">
	{#each faq as item, i (item.q)}
		<Accordion.Item value={`item-${i}`}>
			<Accordion.Trigger>{item.q}</Accordion.Trigger>
			<Accordion.Content>{item.a}</Accordion.Content>
		</Accordion.Item>
	{/each}
</Accordion.Root>
