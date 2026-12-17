<script lang="ts">
	import { Tabs as TabsPrimitive } from 'bits-ui';
	import { cn } from '#lib/utils.js';

	let {
		ref = $bindable(null),
		class: className,
		...restProps
	}: TabsPrimitive.ContentProps = $props();
</script>

<TabsPrimitive.Content
	bind:ref
	data-slot="tabs-content"
	class={cn(
		'flex-1 text-subhead outline-none data-active:animate-in data-active:duration-500 data-active:ease-glass data-active:fade-in-0 data-active:slide-in-from-bottom-1',
		className
	)}
	{...restProps}
/>
