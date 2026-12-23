<script lang="ts">
	import { cn, Text } from '#lib';
	import type { PageHeading } from './api/headings.js';
	import { scrollSpy } from './scroll-spy.svelte.js';

	let { headings, class: className }: { headings: PageHeading[]; class?: string } = $props();

	const spy = scrollSpy(() => headings.map((heading) => heading.id));
</script>

<!-- Links to the page's headings. Stays 48px below the header while the page scrolls. -->
<nav
	aria-labelledby="on-this-page"
	class={cn(
		'sticky top-[calc(--spacing(26)+1px)] max-h-[calc(100svh-(--spacing(38)+1px))] self-start overflow-y-auto',
		className
	)}
>
	<Text.Root size="subhead" id="on-this-page" class="px-2 font-medium">On this page</Text.Root>
	<ul class="mt-2">
		{#each headings as heading (heading.id)}
			<li>
				<a
					href="#{heading.id}"
					aria-current={spy.current === heading.id ? 'location' : undefined}
					class={cn(
						'block rounded-item px-2 py-1.5 text-subhead [overflow-wrap:anywhere] text-muted-foreground focus-ring transition-colors duration-200 ease-glass hover:text-foreground aria-[current]:text-foreground',
						heading.nested && 'pl-5'
					)}
				>
					{heading.title}
				</a>
			</li>
		{/each}
	</ul>
</nav>
