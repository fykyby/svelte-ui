<script lang="ts">
	import { Command as CommandPrimitive } from 'bits-ui';
	import { useStrings } from '#lib/components/strings/context.js';
	import { cn } from '#lib/utils.js';

	let {
		ref = $bindable(null),
		value = $bindable(''),
		label,
		vimBindings = false,
		class: className,
		...restProps
	}: Omit<CommandPrimitive.RootProps, 'vimBindings'> & {
		/** Also move with Ctrl+N, J, P and K. Off, as Ctrl+K usually opens and closes the menu. */
		vimBindings?: boolean;
	} = $props();

	const strings = useStrings();
</script>

<!-- A search field with a list it narrows down. No surface of its own: use Command.Dialog, or put it
     in a popover or on a `glass` panel. -->
<CommandPrimitive.Root
	bind:ref
	bind:value
	data-slot="command"
	label={label ?? strings.commandMenu}
	{vimBindings}
	class={cn(
		'flex min-h-0 w-full flex-col overflow-hidden rounded-panel text-popover-foreground outline-none',
		className
	)}
	{...restProps}
/>
