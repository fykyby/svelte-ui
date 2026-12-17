<script lang="ts">
	import { Menubar as MenubarPrimitive } from 'bits-ui';
	import { cn } from '#lib/utils.js';

	let {
		ref = $bindable(null),
		class: className,
		...restProps
	}: MenubarPrimitive.RootProps = $props();
</script>

<!-- A row of menus, like an app's File / Edit / View. A track like Tabs': 40px, with 32px pills
     4px in. Once a menu is open, moving to another trigger opens its menu; arrow keys move too. -->
<MenubarPrimitive.Root
	bind:ref
	data-slot="menubar"
	class={cn('flex h-10 w-fit items-center gap-1 rounded-control glass-thin p-1', className)}
	{...restProps}
/>
