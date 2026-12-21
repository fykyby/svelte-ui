<script lang="ts">
	import type { HTMLAttributes } from 'svelte/elements';
	import { cn } from '#lib/utils.js';

	let { class: className, ...restProps }: HTMLAttributes<HTMLDivElement> = $props();
</script>

<div
	role="separator"
	data-slot="sidebar-separator"
	class={cn('mx-3 h-px shrink-0 bg-sidebar-border', className)}
	{...restProps}
></div>
