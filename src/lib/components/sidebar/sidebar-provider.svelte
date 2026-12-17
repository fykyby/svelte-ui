<script lang="ts">
	import type { HTMLAttributes } from 'svelte/elements';
	import { cn, type WithElementRef } from '#lib/utils.js';
	import { SidebarState, setSidebar } from './context.svelte.js';

	let {
		ref = $bindable(null),
		open = $bindable(true),
		shortcut = 'b',
		width = '16rem',
		widthIcon = '5rem',
		style,
		class: className,
		children,
		...restProps
	}: WithElementRef<HTMLAttributes<HTMLDivElement>> & {
		/** Desktop: expanded (true) or collapsed. Bind it to save the choice. */
		open?: boolean;
		/** ⌘/Ctrl + this key toggles the sidebar. `false` turns it off. */
		shortcut?: string | false;
		/** Expanded width (desktop and the mobile sheet). */
		width?: string;
		/** Width when collapsed to icons. */
		widthIcon?: string;
	} = $props();

	const sidebar = setSidebar(
		new SidebarState(
			() => open,
			(value) => (open = value)
		)
	);
	const vars = $derived(`--sidebar-width: ${width}; --sidebar-width-icon: ${widthIcon};`);
	$effect.pre(() => {
		sidebar.vars = vars;
	});

	function onkeydown(e: KeyboardEvent) {
		if (shortcut && e.key.toLowerCase() === shortcut && (e.metaKey || e.ctrlKey) && !e.altKey) {
			e.preventDefault();
			sidebar.toggle();
		}
	}
</script>

<svelte:window {onkeydown} />

<!-- Wraps the sidebar and the page (Sidebar.Inset). -->
<div
	bind:this={ref}
	data-slot="sidebar-provider"
	class={cn('group/sidebar-wrapper flex min-h-svh w-full', className)}
	style={style ? `${vars} ${style}` : vars}
	{...restProps}
>
	{@render children?.()}
</div>
