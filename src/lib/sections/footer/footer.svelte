<script lang="ts" module>
	export type FooterColumn = {
		title: string;
		links: { label: string; href: string }[];
	};
</script>

<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { HTMLAttributes } from 'svelte/elements';
	import Link from '#lib/components/link/link.svelte';
	import ContentView from '#lib/internal/content.svelte';
	import { cn, type Content, type HeadingLevel } from '#lib/utils.js';
	import { useStrings } from '#lib/components/strings/context.js';

	let {
		columns = [],
		brand,
		copyright,
		actions,
		level = 2,
		class: className,
		...restProps
	}: Omit<HTMLAttributes<HTMLElement>, 'children'> & {
		/** Groups of links, each under a small title. */
		columns?: FooterColumn[];
		/** Logo, name and a line about the site, on the left. */
		brand?: Snippet;
		/** The legal line at the bottom, e.g. "© 2026 Acme, Inc." */
		copyright?: Content;
		/** At the bottom right: social links, a theme toggle… */
		actions?: Snippet;
		/** Heading level of the column titles. */
		level?: HeadingLevel;
	} = $props();

	const strings = useStrings();
</script>

<!-- The site footer: brand, columns of links, then a legal line. Same container as Section. -->
<footer data-slot="footer" class={cn('border-t border-glass-edge', className)} {...restProps}>
	<div class="page-container flex flex-col gap-12 py-16">
		<div class="flex flex-col gap-12 md:flex-row md:justify-between">
			{#if brand}
				<div class="flex max-w-xs flex-col gap-3 text-subhead text-muted-foreground">
					{@render brand()}
				</div>
			{/if}
			{#if columns.length}
				<nav
					aria-label={strings.footer}
					class="grid grid-cols-2 gap-x-12 gap-y-8 text-subhead sm:grid-cols-[repeat(var(--cols),minmax(0,auto))]"
					style:--cols={columns.length}
				>
					{#each columns as column, i (i)}
						<div class="flex flex-col gap-3">
							<svelte:element this={`h${level}`} class="font-semibold text-foreground">
								{column.title}
							</svelte:element>
							<ul class="flex flex-col gap-3">
								{#each column.links as link, j (j)}
									<li>
										<Link
											href={link.href}
											variant="subtle"
											class="text-muted-foreground hover:text-foreground"
										>
											{link.label}
										</Link>
									</li>
								{/each}
							</ul>
						</div>
					{/each}
				</nav>
			{/if}
		</div>
		{#if copyright || actions}
			<div
				class="flex flex-col-reverse gap-4 border-t border-glass-edge pt-8 text-footnote text-muted-foreground sm:flex-row sm:items-center sm:justify-between"
			>
				{#if copyright}<p><ContentView value={copyright} /></p>{/if}
				{#if actions}<div class="flex items-center gap-2">{@render actions()}</div>{/if}
			</div>
		{/if}
	</div>
</footer>
