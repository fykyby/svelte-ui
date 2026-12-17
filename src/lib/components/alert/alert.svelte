<script lang="ts">
	import { cn, type WithElementRef } from '#lib/utils.js';
	import { alertVariants, type AlertVariant } from './variants.js';
	import type { HTMLAttributes } from 'svelte/elements';

	let {
		ref = $bindable(null),
		class: className,
		variant = 'default',
		role,
		children,
		...restProps
	}: WithElementRef<HTMLAttributes<HTMLDivElement>> & {
		variant?: AlertVariant;
	} = $props();

	// Errors and warnings interrupt the screen reader (alert); the rest are announced politely
	// (status). Pass role to override, or role={null} for alerts that are always on the page.
	const defaultRole = $derived(
		variant === 'destructive' || variant === 'warning' ? 'alert' : 'status'
	);
</script>

<div
	bind:this={ref}
	data-slot="alert"
	role={role === undefined ? defaultRole : role}
	class={cn(alertVariants({ variant }), className)}
	{...restProps}
>
	{@render children?.()}
</div>
