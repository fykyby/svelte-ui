<script lang="ts">
	import { Pagination as PaginationPrimitive } from 'bits-ui';
	import ChevronLeftIcon from '@lucide/svelte/icons/chevron-left';
	import ChevronRightIcon from '@lucide/svelte/icons/chevron-right';
	import { buttonVariants } from '#lib/components/button/variants.js';
	import type { Snippet } from 'svelte';
	import { cn } from '#lib/utils.js';
	import { useStrings } from '#lib/components/strings/context.js';

	let {
		ref = $bindable(null),
		page = $bindable(1),
		count,
		perPage = 10,
		siblingCount = 1,
		label,
		href,
		class: className,
		...restProps
	}: Omit<PaginationPrimitive.RootProps, 'children' | 'child'> & {
		/** Accessible name of the navigation. */
		label?: string;
		/** Makes the pages links, e.g. `(page) => `/blog?page=${page}``: they open in a new tab and
		 * search engines follow them. Set `page` from the address. */
		href?: (page: number) => string;
	} = $props();

	const strings = useStrings();

	// Ghost buttons, like a toolbar's. The current page gets the selected fill and weight.
	const pageButton = cn(
		buttonVariants({ variant: 'ghost', size: 'icon' }),
		'tabular-nums data-selected:bg-accent data-selected:font-semibold data-selected:text-accent-foreground'
	);
	const stepButton = cn(
		buttonVariants({ variant: 'ghost' }),
		'w-10 px-0 @xl/pagination:w-auto @xl/pagination:px-4 [&_span]:hidden @xl/pagination:[&_span]:inline'
	);
	const totalPages = $derived(Math.max(1, Math.ceil(count / perPage)));

	type ButtonProps = { onclick?: (e: MouseEvent) => void; onkeydown?: (e: KeyboardEvent) => void };

	// A page button's props, for a link instead. Enter and modified clicks (new tab, new window) are
	// the browser's; a plain click also updates `page`.
	function linkProps(props: Record<string, unknown>, target: number) {
		const { disabled, onclick, onkeydown, ...rest } = props as ButtonProps &
			Record<string, unknown>;
		return {
			...rest,
			// Drop the button's type.
			type: undefined,
			href: disabled ? undefined : href?.(target),
			role: disabled ? 'link' : undefined,
			'aria-disabled': disabled ? ('true' as const) : undefined,
			onclick: (e: MouseEvent) => {
				if (!disabled && !e.ctrlKey && !e.metaKey && !e.shiftKey && !e.altKey) onclick?.(e);
			},
			onkeydown: (e: KeyboardEvent) => {
				if (e.key !== 'Enter' && e.key !== ' ') onkeydown?.(e);
			}
		};
	}
</script>

{#snippet step(kind: 'prev' | 'next')}
	{#if kind === 'prev'}<ChevronLeftIcon /><span>{strings.previous}</span>
	{:else}<span>{strings.next}</span><ChevronRightIcon />{/if}
{/snippet}

{#snippet button(props: Record<string, unknown>, target: number, content: Snippet)}
	{#if href}
		<!-- eslint-disable-next-line svelte/no-navigation-without-resolve -- the app builds the address -->
		<a {...linkProps(props, target)}>{@render content()}</a>
	{:else}
		<button {...props}>{@render content()}</button>
	{/if}
{/snippet}

<!-- Previous, page numbers with … for skipped runs, next. Arrow keys move between the buttons.
     It fills its parent and adapts to that width: under 448px the numbers give way to "Page 3 of 12" (they need
     up to 392px), and under 576px Previous and Next shrink to their arrows. -->
<nav
	aria-label={label ?? strings.pagination}
	data-slot="pagination"
	class={cn('@container/pagination flex w-full justify-center', className)}
>
	<PaginationPrimitive.Root bind:ref bind:page {count} {perPage} {siblingCount} {...restProps}>
		{#snippet children({ pages })}
			<ul class="flex items-center gap-1">
				<li>
					<PaginationPrimitive.PrevButton
						class={cn(stepButton, '@xl/pagination:pl-3')}
						aria-label={strings.previousPage}
					>
						{#snippet child({ props })}
							{#snippet content()}{@render step('prev')}{/snippet}
							{@render button({ rel: href ? 'prev' : undefined, ...props }, page - 1, content)}
						{/snippet}
					</PaginationPrimitive.PrevButton>
				</li>
				<li
					class="px-3 text-subhead whitespace-nowrap text-muted-foreground tabular-nums @md/pagination:hidden"
				>
					{strings.pageOf(page, totalPages)}
				</li>
				{#each pages as p (p.key)}
					<li class="hidden @md/pagination:block">
						{#if p.type === 'ellipsis'}
							<span
								aria-hidden="true"
								class="flex size-10 items-center justify-center text-subhead text-muted-foreground"
							>
								…
							</span>
						{:else}
							{@const number = p.value}
							<PaginationPrimitive.Page
								page={p}
								class={pageButton}
								aria-label={strings.page(number)}
								aria-current={number === page ? 'page' : undefined}
							>
								{#snippet child({ props })}
									{#snippet content()}{number}{/snippet}
									{@render button(props, number, content)}
								{/snippet}
							</PaginationPrimitive.Page>
						{/if}
					</li>
				{/each}
				<li>
					<PaginationPrimitive.NextButton
						class={cn(stepButton, '@xl/pagination:pr-3')}
						aria-label={strings.nextPage}
					>
						{#snippet child({ props })}
							{#snippet content()}{@render step('next')}{/snippet}
							{@render button({ rel: href ? 'next' : undefined, ...props }, page + 1, content)}
						{/snippet}
					</PaginationPrimitive.NextButton>
				</li>
			</ul>
		{/snippet}
	</PaginationPrimitive.Root>
</nav>
