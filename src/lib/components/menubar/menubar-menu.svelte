<script lang="ts">
	import { Menubar as MenubarPrimitive } from 'bits-ui';

	let { ...restProps }: MenubarPrimitive.MenuProps = $props();
</script>

<!-- One menu: a Trigger and its Content. -->
<MenubarPrimitive.Menu {...restProps} />
