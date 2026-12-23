<script lang="ts">
	import type { Snippet } from 'svelte';
	import { resolve } from '$app/paths';
	import { Badge, Button, Header, ThemeToggle } from '#lib';
	// The header shows the package's version, so it changes with each release.
	import { repository, version } from '../../package.json';

	let { barClass, brandClass, start }: { barClass?: string; brandClass?: string; start?: Snippet } =
		$props();
</script>

<Header.Root {barClass}>
	{@render start?.()}
	<Header.Brand href={resolve('/')} class={brandClass}>
		fykyby/svelte-ui
		<Badge.Root variant="secondary" class="max-sm:hidden">v{version}</Badge.Root>
	</Header.Brand>
	<!-- Phones only have room for some of it. The start page and the docs menu lead to the docs too. -->
	<Header.Actions>
		<Button.Root variant="ghost" class="max-sm:hidden" href={resolve('/docs/getting-started')}>
			Docs
		</Button.Root>
		<Button.Root
			variant="ghost"
			class="max-sm:px-3"
			href={repository.url.replace(/^git\+|\.git$/g, '')}
			target="_blank"
			rel="noopener noreferrer"
		>
			GitHub
		</Button.Root>
		<ThemeToggle.Root />
	</Header.Actions>
</Header.Root>
