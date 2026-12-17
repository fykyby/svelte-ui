<script lang="ts">
	import type { HTMLButtonAttributes } from 'svelte/elements';
	import SunIcon from '@lucide/svelte/icons/sun';
	import MoonIcon from '@lucide/svelte/icons/moon';
	import {
		buttonVariants,
		type ButtonSize,
		type ButtonVariant
	} from '#lib/components/button/variants.js';
	import { cn, type WithElementRef } from '#lib/utils.js';
	import { toggleTheme } from '#lib/theme-mode.js';

	type Props = Omit<WithElementRef<HTMLButtonAttributes, HTMLButtonElement>, 'children'> & {
		variant?: ButtonVariant;
		size?: ButtonSize;
		/** Accessible name and tooltip. */
		label?: string;
	};

	let {
		ref = $bindable(null),
		variant = 'ghost',
		size = 'icon',
		label = 'Toggle dark mode',
		class: className,
		onclick,
		...restProps
	}: Props = $props();
</script>

<!--
	Switches between light and dark with the theme's color fade (see toggleTheme).
	Needs <ModeWatcher disableTransitions={false} synchronousModeChanges /> in the app's layout.
	Call event.preventDefault() in your own onclick to stop the switch.
-->
<button
	bind:this={ref}
	type="button"
	data-slot="theme-toggle"
	aria-label={label}
	title={label}
	class={cn(buttonVariants({ variant, size }), 'relative', className)}
	onclick={(event) => {
		onclick?.(event);
		if (!event.defaultPrevented) toggleTheme();
	}}
	{...restProps}
>
	<SunIcon
		class="scale-100 rotate-0 transition-[scale,rotate] duration-500 ease-spring dark:scale-0 dark:-rotate-90"
	/>
	<MoonIcon
		class="absolute scale-0 rotate-90 transition-[scale,rotate] duration-500 ease-spring dark:scale-100 dark:rotate-0"
	/>
</button>
