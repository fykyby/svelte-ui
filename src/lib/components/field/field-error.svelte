<script lang="ts">
	import { untrack } from 'svelte';
	import type { HTMLAttributes } from 'svelte/elements';
	import { cn, type WithElementRef } from '#lib/utils.js';
	import { getField } from './context.svelte.js';

	type Props = WithElementRef<HTMLAttributes<HTMLDivElement>> & {
		/** Message(s) to show, e.g. from a validation library. Empty or null shows nothing. */
		errors?: string | (string | undefined | null)[] | null;
	};

	let { ref = $bindable(null), errors, class: className, children, ...restProps }: Props = $props();

	const field = getField();
	const messages = $derived(
		(Array.isArray(errors) ? errors : [errors]).filter((m): m is string => !!m)
	);
	const visible = $derived(!!children || messages.length > 0);

	// While a message shows, the field (and its control) is invalid and points at it.
	$effect(() => {
		if (!field || !visible) return;
		untrack(() => field.errors++);
		return () => untrack(() => field.errors--);
	});
</script>

{#if visible}
	<div
		bind:this={ref}
		id={field?.errorId}
		role="alert"
		data-slot="field-error"
		class={cn('text-subhead font-medium text-destructive-text', className)}
		{...restProps}
	>
		{#if children}
			{@render children()}
		{:else if messages.length === 1}
			{messages[0]}
		{:else}
			<ul class="ml-4 list-disc">
				{#each messages as message, i (i)}
					<li>{message}</li>
				{/each}
			</ul>
		{/if}
	</div>
{/if}
