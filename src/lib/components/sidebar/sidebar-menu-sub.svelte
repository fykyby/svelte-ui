<script lang="ts">
	import type { HTMLAttributes } from 'svelte/elements';
	import { cn, type WithElementRef } from '#lib/utils.js';

	let {
		ref = $bindable(null),
		class: className,
		children,
		...restProps
	}: WithElementRef<HTMLAttributes<HTMLUListElement>, HTMLUListElement> = $props();
</script>

<!-- Rows nested under a MenuButton, inside its MenuItem. Indented behind the same guide line as a
     nested GroupContent: under the center of the parent's icon, then 8px to the rows. mt-0.5 is the
     menu's own row gap, kept inside, so it folds away with the rows in a Collapsible. Hidden on the
     icon rail, where there's no room for it. -->
<ul
	bind:this={ref}
	data-slot="sidebar-menu-sub"
	class={cn(
		'mt-0.5 ml-5 flex min-w-0 flex-col gap-0.5 border-l border-sidebar-border pl-2 group-data-[collapsible=icon]/sidebar:hidden',
		className
	)}
	{...restProps}
>
	{@render children?.()}
</ul>
