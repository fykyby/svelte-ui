<script lang="ts">
	import { ContextMenu as ContextMenuPrimitive } from 'bits-ui';
	import { cn } from '#lib/utils.js';

	let {
		ref = $bindable(null),
		class: className,
		...restProps
	}: ContextMenuPrimitive.TriggerProps = $props();
</script>

<!-- The area that opens the menu, by right-click or a long press. A long press must not select text
     or open the phone's own menu. The menu key opens it when focus is inside, so put something
     focusable in it, and offer the same actions somewhere visible too. -->
<ContextMenuPrimitive.Trigger
	bind:ref
	data-slot="context-menu-trigger"
	class={cn('select-none [-webkit-touch-callout:none]', className)}
	{...restProps}
/>
