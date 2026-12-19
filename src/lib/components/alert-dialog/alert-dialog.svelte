<script lang="ts">
	import { AlertDialog as AlertDialogPrimitive } from 'bits-ui';

	let { open = $bindable(false), ...restProps }: AlertDialogPrimitive.RootProps = $props();
</script>

<!-- A confirmation that needs an answer: Cancel or the action. Announced as an alert dialog, it
     doesn't close on a click outside and has no close button; Escape cancels. -->
<AlertDialogPrimitive.Root bind:open {...restProps} />
