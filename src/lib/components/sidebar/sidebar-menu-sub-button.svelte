<script lang="ts">
	import type { ComponentProps } from 'svelte';
	import MenuButton from './sidebar-menu-button.svelte';

	let { ...restProps }: Omit<ComponentProps<typeof MenuButton>, 'size' | 'tooltip'> = $props();
</script>

<!-- A row in a MenuSub: a MenuButton without a size or tooltip (it's never on the icon rail). Text
     only; the parent's icon already says what it belongs to. Children pass through restProps. -->
<MenuButton data-slot="sidebar-menu-sub-button" {...restProps} />
