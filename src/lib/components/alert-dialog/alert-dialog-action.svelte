<script lang="ts">
	import { AlertDialog as AlertDialogPrimitive } from 'bits-ui';
	import { untrack, type Snippet } from 'svelte';
	import { Button } from '#lib/components/button/index.js';
	import type { ButtonSize, ButtonVariant } from '#lib/components/button/variants.js';
	import type { WithoutChildrenOrChild } from '#lib/utils.js';
	import { getAlertDialog } from './context.svelte.js';

	let {
		ref = $bindable(null),
		variant = 'default',
		size = 'default',
		loading,
		class: className,
		children,
		...restProps
	}: WithoutChildrenOrChild<AlertDialogPrimitive.ActionProps> & {
		/** `destructive` for deleting or anything that can't be undone. */
		variant?: ButtonVariant;
		size?: ButtonSize;
		/** While the action runs: the button's spinner, and the dialog stays open. */
		loading?: boolean;
		children?: Snippet;
	} = $props();

	// Tell the dialog while this is loading, so Escape waits for it.
	const alertDialog = getAlertDialog();
	$effect(() => {
		if (!loading || !alertDialog) return;
		// untrack: the effect changes the count without depending on it.
		untrack(() => alertDialog.loading++);
		return () => untrack(() => alertDialog.loading--);
	});
</script>

<!-- Does the thing. It doesn't close the dialog by itself: close it (open = false) when the work
     is done, so an action that can fail or take a while keeps the dialog up, with `loading`.
     While it's loading, Escape doesn't close the dialog. -->
<AlertDialogPrimitive.Action bind:ref {...restProps}>
	{#snippet child({ props })}
		<Button {...props} {variant} {size} {loading} class={className} data-slot="alert-dialog-action">
			{@render children?.()}
		</Button>
	{/snippet}
</AlertDialogPrimitive.Action>
