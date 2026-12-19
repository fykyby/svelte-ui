<script lang="ts">
	import { AlertDialog as AlertDialogPrimitive } from 'bits-ui';
	import type { Snippet } from 'svelte';
	import { Button } from '#lib/components/button/index.js';
	import type { ButtonSize, ButtonVariant } from '#lib/components/button/variants.js';
	import type { WithoutChildrenOrChild } from '#lib/utils.js';

	let {
		ref = $bindable(null),
		variant = 'outline',
		size = 'default',
		class: className,
		children,
		...restProps
	}: WithoutChildrenOrChild<AlertDialogPrimitive.CancelProps> & {
		variant?: ButtonVariant;
		size?: ButtonSize;
		children?: Snippet;
	} = $props();
</script>

<!-- Closes the dialog. Focused when it opens, so a reflexive Enter is the safe answer. -->
<AlertDialogPrimitive.Cancel bind:ref {...restProps}>
	{#snippet child({ props })}
		<Button {...props} {variant} {size} class={className} data-slot="alert-dialog-cancel">
			{@render children?.()}
		</Button>
	{/snippet}
</AlertDialogPrimitive.Cancel>
