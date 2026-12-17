<script lang="ts">
	import { Avatar as AvatarPrimitive } from 'bits-ui';
	import { cn } from '#lib/utils.js';

	let {
		ref = $bindable(null),
		loadingStatus = $bindable('loading'),
		size = 'default',
		class: className,
		...restProps
	}: AvatarPrimitive.RootProps & {
		size?: 'default' | 'sm' | 'lg';
	} = $props();
</script>

<AvatarPrimitive.Root
	bind:ref
	bind:loadingStatus
	data-slot="avatar"
	data-size={size}
	class={cn(
		'group/avatar relative flex size-9 shrink-0 rounded-full select-none after:absolute after:inset-0 after:rounded-full after:shadow-[inset_0_0_0_1px_var(--glass-edge)] data-[size=lg]:size-12 data-[size=sm]:size-7',
		className
	)}
	{...restProps}
/>
