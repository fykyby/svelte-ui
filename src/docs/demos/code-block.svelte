<script lang="ts">
	import { CodeBlock } from '#lib';

	const css = `@import 'tailwindcss';
@import '@fykyby/svelte-ui/theme.css';`;
</script>

<div class="flex w-full max-w-xl flex-col gap-4">
	<CodeBlock.Root code="npm install @fykyby/svelte-ui" />
	<CodeBlock.Root title="src/app.css" code={css} />
</div>
