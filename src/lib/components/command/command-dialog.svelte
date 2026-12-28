<script lang="ts">
	import { Command as CommandPrimitive } from 'bits-ui';
	import * as Dialog from '#lib/components/dialog/index.js';
	import { useStrings } from '#lib/components/strings/context.js';
	import { cn } from '#lib/utils.js';
	import Command from './command.svelte';

	let {
		open = $bindable(false),
		value = $bindable(''),
		label,
		vimBindings = false,
		class: className,
		children,
		...restProps
	}: Omit<CommandPrimitive.RootProps, 'child' | 'vimBindings'> & {
		/** Whether the dialog is open. Bind it to open it from a button or a shortcut. */
		open?: boolean;
		/** Also move with Ctrl+N, J, P and K. Off, as Ctrl+K usually opens and closes the menu. */
		vimBindings?: boolean;
	} = $props();

	const strings = useStrings();
	const title = $derived(label ?? strings.commandMenu);
</script>

<!-- A command menu over the page. A menu, so it has a menu's corners. It hangs from a fixed top edge:
     centered, it would jump as the list gets shorter. Close it yourself in an item's onSelect. -->
<Dialog.Root bind:open>
	<Dialog.Content
		data-slot="command-dialog"
		showCloseButton={false}
		class={cn(
			'top-[12svh] flex max-h-[76svh] translate-y-0 flex-col gap-0 overflow-hidden rounded-panel p-0 sm:max-w-lg',
			className
		)}
	>
		<Dialog.Title class="sr-only">{title}</Dialog.Title>
		<Command bind:value label={title} {vimBindings} {...restProps}>
			{@render children?.()}
		</Command>
	</Dialog.Content>
</Dialog.Root>
