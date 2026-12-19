<script lang="ts">
	import { AlertDialog as AlertDialogPrimitive } from 'bits-ui';
	import type { ComponentProps, Snippet } from 'svelte';
	import DialogOverlay from '#lib/components/dialog/dialog-overlay.svelte';
	import DialogPortal from '#lib/components/dialog/dialog-portal.svelte';
	import { dialogPanel } from '#lib/components/dialog/variants.js';
	import { cn, type WithoutChildrenOrChild } from '#lib/utils.js';
	import { AlertDialogState, setAlertDialog } from './context.svelte.js';

	let {
		ref = $bindable(null),
		class: className,
		portalProps,
		onOpenAutoFocus,
		escapeKeydownBehavior = 'close',
		children,
		...restProps
	}: WithoutChildrenOrChild<AlertDialogPrimitive.ContentProps> & {
		portalProps?: WithoutChildrenOrChild<ComponentProps<typeof DialogPortal>>;
		children: Snippet;
	} = $props();

	// While an Action is loading, Escape does nothing, like the overlay: the work can't be
	// cancelled halfway, so the dialog stays until it's done.
	const alertDialog = setAlertDialog(new AlertDialogState());
</script>

<!-- The Dialog's panel, overlay and motion, without the close button. Focus starts on Cancel
     (Bits UI would focus the panel), so pressing Enter right away never runs the action. -->
<DialogPortal {...portalProps}>
	<DialogOverlay />
	<AlertDialogPrimitive.Content
		bind:ref
		data-slot="alert-dialog-content"
		class={cn(dialogPanel, className)}
		onOpenAutoFocus={(e) => {
			onOpenAutoFocus?.(e);
			if (e.defaultPrevented) return;
			const cancel = ref?.querySelector<HTMLElement>('[data-alert-dialog-cancel]');
			if (!cancel) return;
			e.preventDefault();
			cancel.focus();
		}}
		escapeKeydownBehavior={alertDialog.busy ? 'ignore' : escapeKeydownBehavior}
		{...restProps}
	>
		{@render children?.()}
	</AlertDialogPrimitive.Content>
</DialogPortal>
