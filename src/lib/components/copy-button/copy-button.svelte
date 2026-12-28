<script lang="ts">
	import type { HTMLButtonAttributes } from 'svelte/elements';
	import CheckIcon from '@lucide/svelte/icons/check';
	import CopyIcon from '@lucide/svelte/icons/copy';
	import { Button } from '#lib/components/button/index.js';
	import type { ButtonSize, ButtonVariant } from '#lib/components/button/variants.js';
	import { IconSwap } from '#lib/components/icon-swap/index.js';
	import { useStrings } from '#lib/components/strings/context.js';
	import type { WithElementRef } from '#lib/utils.js';

	type Props = WithElementRef<Omit<HTMLButtonAttributes, 'value'>, HTMLButtonElement> & {
		/** The text to copy. */
		value: string;
		variant?: ButtonVariant;
		/** Button's sizes. Defaults to `default` with a label inside and to `icon` without. */
		size?: ButtonSize;
	};

	let {
		ref = $bindable(null),
		value,
		variant = 'ghost',
		size,
		onclick,
		children,
		...restProps
	}: Props = $props();

	const strings = useStrings();

	let copied = $state(false);
	let timer: ReturnType<typeof setTimeout> | undefined;
	$effect(() => () => clearTimeout(timer));

	async function copy() {
		try {
			await navigator.clipboard.writeText(value);
		} catch {
			return;
		}
		copied = true;
		clearTimeout(timer);
		timer = setTimeout(() => (copied = false), 1500);
	}
</script>

<!-- Copies text. The icon turns into a check for a moment, and screen readers hear "Copied". Without
     a label inside, it is an icon button named by the kit's strings. -->
<Button
	bind:ref
	data-slot="copy-button"
	{variant}
	size={size ?? (children ? 'default' : 'icon')}
	aria-label={children ? undefined : strings.copy}
	onclick={(e: MouseEvent) => {
		onclick?.(e as Parameters<NonNullable<typeof onclick>>[0]);
		void copy();
	}}
	{...restProps as object}
>
	<IconSwap active={copied} data-icon={children ? 'inline-start' : undefined}>
		{#snippet icon()}<CopyIcon />{/snippet}
		{#snippet activeIcon()}<CheckIcon />{/snippet}
	</IconSwap>
	{@render children?.()}
</Button>
<span role="status" class="sr-only">{copied ? strings.copied : ''}</span>
