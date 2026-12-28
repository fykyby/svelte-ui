<script lang="ts">
	import { Command as CommandPrimitive } from 'bits-ui';
	import type { WithoutChild } from '#lib/utils.js';

	let {
		ref = $bindable(null),
		heading,
		value,
		children,
		...restProps
	}: WithoutChild<CommandPrimitive.GroupProps> & {
		/** A label above the group. */
		heading?: string;
	} = $props();

	const uid = $props.id();
</script>

<!-- Hidden while none of its items match. -->
<CommandPrimitive.Group
	bind:ref
	data-slot="command-group"
	value={value ?? heading ?? uid}
	{...restProps}
>
	{#if heading}
		<CommandPrimitive.GroupHeading
			data-slot="command-group-heading"
			class="px-3 py-1.5 text-caption font-medium text-muted-foreground"
		>
			{heading}
		</CommandPrimitive.GroupHeading>
	{/if}
	<CommandPrimitive.GroupItems>
		{@render children?.()}
	</CommandPrimitive.GroupItems>
</CommandPrimitive.Group>
