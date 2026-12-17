<script lang="ts">
	import { Combobox as ComboboxPrimitive } from 'bits-ui';

	let {
		open = $bindable(false),
		value = $bindable(),
		...restProps
	}: ComboboxPrimitive.RootProps = $props();
</script>

<!-- A select you can type into. Bits UI doesn't filter: filter the items yourself from the typed
     text, in Combobox.Input's oninput. type="single" or "multiple", like Select. -->
<ComboboxPrimitive.Root bind:open bind:value={value as never} {...restProps} />
