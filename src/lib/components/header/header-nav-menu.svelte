<script lang="ts">
	import type { Snippet } from 'svelte';
	import ChevronDownIcon from '@lucide/svelte/icons/chevron-down';
	import * as Collapsible from '#lib/components/collapsible/index.js';
	import * as NavigationMenu from '#lib/components/navigation-menu/index.js';
	import { cn } from '#lib/utils.js';
	import { useHeaderNavPlace } from './context.svelte.js';
	import { panelRow } from './variants.js';

	let {
		label,
		open = $bindable(false),
		id,
		class: className,
		children
	}: {
		/** The trigger's text. */
		label: string;
		/** Small-screen panel only: whether the group is folded open. */
		open?: boolean;
		/** Id of the menu in the bar. The small-screen panel repeats the menu, without the id. */
		id?: string;
		/** Classes for the menu's content in the bar, e.g. its width (`w-80`). */
		class?: string;
		/** NavMenuLink parts. */
		children?: Snippet;
	} = $props();

	const place = $derived(useHeaderNavPlace());
</script>

<!-- A group of links. In the bar, a NavigationMenu trigger with its menu; in the small-screen
     panel, a row that folds the links open below it, indented on a guide line like Sidebar's
     groups. -->
{#if place === 'panel'}
	<Collapsible.Root bind:open data-slot="header-nav-menu">
		<Collapsible.Trigger
			class={cn(
				panelRow,
				'group/header-nav-menu justify-between data-[state=open]:text-foreground'
			)}
		>
			{label}
			<ChevronDownIcon
				aria-hidden="true"
				class="size-4 text-muted-foreground transition-transform duration-500 ease-glass group-data-[state=open]/header-nav-menu:rotate-180"
			/>
		</Collapsible.Trigger>
		<!-- pt-0.5: the panel's 2px row gap, inside the part that folds. -->
		<Collapsible.Content class="pt-0.5">
			<div class="ml-3 flex flex-col gap-0.5 border-l border-glass-edge pl-2">
				{@render children?.()}
			</div>
		</Collapsible.Content>
	</Collapsible.Root>
{:else}
	<NavigationMenu.Item {id} data-slot="header-nav-menu">
		<NavigationMenu.Trigger>{label}</NavigationMenu.Trigger>
		<NavigationMenu.Content class={cn('grid gap-0.5', className)}>
			{@render children?.()}
		</NavigationMenu.Content>
	</NavigationMenu.Item>
{/if}
