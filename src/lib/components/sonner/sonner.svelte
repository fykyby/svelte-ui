<script lang="ts">
	import { mode } from 'mode-watcher';
	import { Toaster as Sonner, type ToasterProps as SonnerProps } from 'svelte-sonner';
	import Spinner from '#lib/components/spinner/spinner.svelte';
	import CircleCheckIcon from '@lucide/svelte/icons/circle-check';
	import OctagonXIcon from '@lucide/svelte/icons/octagon-x';
	import InfoIcon from '@lucide/svelte/icons/info';
	import TriangleAlertIcon from '@lucide/svelte/icons/triangle-alert';
	import XIcon from '@lucide/svelte/icons/x';
	import { tones } from '#lib/components/alert/variants.js';
	import { buttonVariants } from '#lib/components/button/variants.js';

	let { ...restProps }: SonnerProps = $props();
</script>

<!--
	Toasts are unstyled sonner toasts dressed like <Alert>: same surface, padding, radius, type,
	status colors, and the icon aligned with the title. The close button sits inside, top right.
-->
<Sonner
	theme={mode.current}
	class="toaster group"
	closeButton
	visibleToasts={6}
	toastOptions={{
		unstyled: true,
		classes: {
			// Spring for movement (enter, stacking), like the dialog.
			toast:
				'group/toast glass-thick flex w-(--width) items-start gap-3 rounded-card p-(--panel-padding) pr-12 font-sans text-subhead text-foreground [transition:transform_500ms_var(--ease-spring),opacity_300ms_var(--ease-glass),height_500ms_var(--ease-spring),box-shadow_200ms]',
			icon: 'flex size-4 shrink-0 translate-y-0.5 items-center text-(--tone,var(--foreground)) [&_svg]:size-4',
			content: 'flex flex-1 flex-col gap-1',
			title: 'font-semibold',
			description: 'leading-relaxed text-muted-foreground',
			actionButton: buttonVariants({ size: 'xs' }) + ' mt-1 self-start',
			cancelButton: buttonVariants({ size: 'xs', variant: 'secondary' }) + ' mt-1 self-start',
			closeButton:
				'focus-ring absolute top-3.5 right-3.5 flex size-6 items-center justify-center rounded-control text-muted-foreground hover:bg-fill-strong hover:text-foreground',
			info: tones.info,
			success: tones.success,
			warning: tones.warning,
			error: tones.destructive
		}
	}}
	{...restProps}
>
	{#snippet loadingIcon()}
		<!-- The toast's message says what's loading. -->
		<Spinner label="" />
	{/snippet}
	{#snippet successIcon()}
		<CircleCheckIcon />
	{/snippet}
	{#snippet errorIcon()}
		<OctagonXIcon />
	{/snippet}
	{#snippet infoIcon()}
		<InfoIcon />
	{/snippet}
	{#snippet warningIcon()}
		<TriangleAlertIcon />
	{/snippet}
	{#snippet closeIcon()}
		<XIcon class="size-3.5" />
	{/snippet}
</Sonner>
