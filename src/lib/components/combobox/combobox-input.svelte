<script lang="ts">
	import { Combobox as ComboboxPrimitive } from 'bits-ui';
	import ChevronDownIcon from '@lucide/svelte/icons/chevron-down';
	import { buttonVariants } from '#lib/components/button/variants.js';
	import { getField } from '#lib/components/field/context.svelte.js';
	import { cn, type WithoutChild } from '#lib/utils.js';
	import { useStrings } from '#lib/components/strings/context.js';

	let {
		ref = $bindable(null),
		class: className,
		...restProps
	}: WithoutChild<ComboboxPrimitive.InputProps> = $props();

	const strings = useStrings();

	// Inside a <Field>: take its id, hint/error links and invalid state.
	const field = getField();
</script>

<!-- Input's pill with Select's chevron. The chevron is a 32px button 4px in from the end, so it
     sits evenly in the 40px pill; it opens the list too, as does typing or ArrowDown. -->
<div data-slot="combobox-input" class={cn('relative w-full', className)}>
	<ComboboxPrimitive.Input
		bind:ref
		class="h-10 w-full min-w-0 rounded-control glass-thin pr-11 pl-4 text-subhead focus-ring invalid-ring transition-[color,background-color,box-shadow] duration-200 ease-glass placeholder:text-muted-foreground disabled:opacity-40 pointer-coarse:text-body"
		{...field?.controlProps}
		{...restProps}
	/>
	<ComboboxPrimitive.Trigger
		aria-label={strings.showOptions}
		tabindex={-1}
		class={cn(
			buttonVariants({ variant: 'ghost', size: 'icon-sm' }),
			'group/combobox-trigger absolute top-1 right-1 text-muted-foreground'
		)}
	>
		<ChevronDownIcon
			class="transition-transform duration-300 ease-glass group-data-[state=open]/combobox-trigger:rotate-180"
		/>
	</ComboboxPrimitive.Trigger>
</div>
