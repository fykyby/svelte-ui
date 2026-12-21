<script lang="ts">
	import { cn, type WithElementRef } from '#lib/utils.js';
	import { getField } from '#lib/components/field/context.svelte.js';
	import type { HTMLInputAttributes, HTMLInputTypeAttribute } from 'svelte/elements';

	type InputType = Exclude<HTMLInputTypeAttribute, 'file'>;

	type Props = WithElementRef<
		Omit<HTMLInputAttributes, 'type'> &
			({ type: 'file'; files?: FileList | null } | { type?: InputType; files?: undefined })
	>;

	let {
		ref = $bindable(null),
		value = $bindable(),
		type,
		files = $bindable(),
		class: className,
		'data-slot': dataSlot = 'input',
		...restProps
	}: Props = $props();

	// Inside a <Field>: take its id, hint/error links and invalid state.
	const field = getField();
</script>

{#if type === 'file'}
	<input
		bind:this={ref}
		data-slot={dataSlot}
		class={cn(
			'h-10 w-full min-w-0 rounded-control glass-thin px-4 py-1 text-subhead focus-ring invalid-ring transition-[color,background-color,box-shadow,transform,scale,translate,opacity] duration-200 ease-glass file:inline-flex file:h-7 file:border-0 file:bg-transparent file:text-subhead file:font-medium file:text-foreground placeholder:text-muted-foreground disabled:opacity-40 pointer-coarse:text-body',
			className
		)}
		type="file"
		bind:files
		bind:value
		{...field?.controlProps}
		{...restProps}
	/>
{:else}
	<input
		bind:this={ref}
		data-slot={dataSlot}
		class={cn(
			'h-10 w-full min-w-0 rounded-control glass-thin px-4 py-1 text-subhead focus-ring invalid-ring transition-[color,background-color,box-shadow,transform,scale,translate,opacity] duration-200 ease-glass placeholder:text-muted-foreground disabled:opacity-40 pointer-coarse:text-body',
			className
		)}
		{type}
		bind:value
		{...field?.controlProps}
		{...restProps}
	/>
{/if}
