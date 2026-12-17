<script lang="ts">
	import { Pagination as PaginationPrimitive } from 'bits-ui';
	import ChevronLeftIcon from '@lucide/svelte/icons/chevron-left';
	import ChevronRightIcon from '@lucide/svelte/icons/chevron-right';
	import { buttonVariants } from '#lib/components/button/variants.js';
	import { cn } from '#lib/utils.js';

	let {
		ref = $bindable(null),
		page = $bindable(1),
		count,
		perPage = 10,
		siblingCount = 1,
		label = 'Pagination',
		class: className,
		...restProps
	}: Omit<PaginationPrimitive.RootProps, 'children' | 'child'> & {
		/** Accessible name of the navigation. */
		label?: string;
	} = $props();

	// Ghost buttons, like a toolbar's. The current page gets the selected fill and weight.
	const pageButton = cn(
		buttonVariants({ variant: 'ghost', size: 'icon' }),
		'tabular-nums data-selected:bg-fill-strong data-selected:font-semibold'
	);
	const stepButton = cn(
		buttonVariants({ variant: 'ghost' }),
		'w-10 px-0 @xl/pagination:w-auto @xl/pagination:px-4 [&_span]:hidden @xl/pagination:[&_span]:inline'
	);
	const totalPages = $derived(Math.max(1, Math.ceil(count / perPage)));
</script>

<!-- Previous, page numbers with … for skipped runs, next. Arrow keys move between the buttons.
     It fills its parent and adapts to that width: under 448px the numbers give way to "Page 3 of 12" (they need
     up to 392px), and under 576px Previous and Next shrink to their arrows. -->
<nav
	aria-label={label}
	data-slot="pagination"
	class={cn('@container/pagination flex w-full justify-center', className)}
>
	<PaginationPrimitive.Root bind:ref bind:page {count} {perPage} {siblingCount} {...restProps}>
		{#snippet children({ pages })}
			<ul class="flex items-center gap-1">
				<li>
					<PaginationPrimitive.PrevButton
						class={cn(stepButton, '@xl/pagination:pl-3')}
						aria-label="Previous page"
					>
						<ChevronLeftIcon />
						<span>Previous</span>
					</PaginationPrimitive.PrevButton>
				</li>
				<li
					class="px-3 text-subhead whitespace-nowrap text-muted-foreground tabular-nums @md/pagination:hidden"
				>
					Page {page} of {totalPages}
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
							<PaginationPrimitive.Page
								page={p}
								class={pageButton}
								aria-label="Page {p.value}"
								aria-current={p.value === page ? 'page' : undefined}
							>
								{p.value}
							</PaginationPrimitive.Page>
						{/if}
					</li>
				{/each}
				<li>
					<PaginationPrimitive.NextButton
						class={cn(stepButton, '@xl/pagination:pr-3')}
						aria-label="Next page"
					>
						<span>Next</span>
						<ChevronRightIcon />
					</PaginationPrimitive.NextButton>
				</li>
			</ul>
		{/snippet}
	</PaginationPrimitive.Root>
</nav>
