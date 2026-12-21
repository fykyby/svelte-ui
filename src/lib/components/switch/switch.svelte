<script lang="ts">
	import { Switch as SwitchPrimitive } from 'bits-ui';
	import { getField } from '#lib/components/field/context.svelte.js';
	import { cn, type WithoutChildrenOrChild } from '#lib/utils.js';

	let {
		ref = $bindable(null),
		class: className,
		checked = $bindable(false),
		size = 'default',
		onCheckedChange,
		...restProps
	}: WithoutChildrenOrChild<SwitchPrimitive.RootProps> & {
		size?: 'sm' | 'default';
	} = $props();

	// Inside a <Field>: take its id, hint/error links and invalid state.
	const field = getField();

	// The thumb's stretch animation only runs for changes the user makes, so a switch that
	// renders already "on" doesn't play it on page load.
	let animate = $state(false);
</script>

<SwitchPrimitive.Root
	bind:ref
	bind:checked
	onCheckedChange={(value) => {
		animate = true;
		onCheckedChange?.(value);
	}}
	data-slot="switch"
	data-size={size}
	data-animate={animate ? '' : undefined}
	class={cn(
		'peer group/switch relative inline-flex shrink-0 items-center rounded-control p-0.5 focus-ring invalid-ring transition-colors duration-300 ease-glass contain-layout after:absolute after:-inset-x-3 after:-inset-y-2 data-checked:bg-primary data-unchecked:bg-fill-strong data-unchecked:shadow-[inset_0_0_0_1px_var(--glass-edge)] data-disabled:opacity-40',
		// Thumb geometry: --thumb-w resting width, --thumb-x travel.
		// contain-layout keeps the stretch's width changes from re-laying-out the page.
		'data-[size=default]:h-7 data-[size=default]:w-12 data-[size=default]:[--thumb-w:1.5rem] data-[size=default]:[--thumb-x:1.25rem]',
		'data-[size=sm]:h-5 data-[size=sm]:w-8 data-[size=sm]:[--thumb-w:1rem] data-[size=sm]:[--thumb-x:0.75rem]',
		className
	)}
	{...field?.controlProps}
	{...restProps}
>
	<SwitchPrimitive.Thumb
		data-slot="switch-thumb"
		class={cn(
			'pointer-events-none block h-full w-(--thumb-w) rounded-control bg-white shadow-[0_0_0_1px_var(--glass-edge),var(--elevation-sm)] transition-[translate] duration-300 ease-glass data-checked:translate-x-(--thumb-x)',
			// When toggled, it slides at once while its leading edge stretches ahead (theme.css).
			'group-data-animate/switch:switch-thumb-motion'
		)}
	/>
</SwitchPrimitive.Root>
