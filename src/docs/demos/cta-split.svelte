<script lang="ts">
	import { Button, CodeBlock, Cta } from '#lib';

	const setup = `npm install @fykyby/svelte-ui

# src/app.css
@import 'tailwindcss';
@import '@fykyby/svelte-ui/theme.css';`;
</script>

<Cta.Root
	variant="split"
	card
	title="Ready to ship?"
	description="Install the kit, import the theme and build your first page in minutes."
>
	{#snippet actions()}
		<Button.Root size="lg">Get started</Button.Root>
		<Button.Root size="lg" variant="outline">Read the docs</Button.Root>
	{/snippet}
	{#snippet media()}
		<CodeBlock.Root title="Terminal" code={setup} />
	{/snippet}
</Cta.Root>
