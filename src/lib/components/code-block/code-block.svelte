<script lang="ts">
	import type { HTMLAttributes } from 'svelte/elements';
	import CopyIcon from '@lucide/svelte/icons/copy';
	import CheckIcon from '@lucide/svelte/icons/check';
	import Button from '#lib/components/button/button.svelte';
	import { cn, type WithElementRef } from '#lib/utils.js';
	import { useStrings } from '#lib/components/strings/context.js';

	let {
		ref = $bindable(null),
		code,
		title,
		wrap = false,
		class: className,
		...restProps
	}: WithElementRef<Omit<HTMLAttributes<HTMLDivElement>, 'children' | 'title'>> & {
		/** The text to show and copy. */
		code: string;
		/** A file name or label, shown in a bar above the code. */
		title?: string;
		/** Wrap long lines instead of scrolling sideways, e.g. for plain text or commands. */
		wrap?: boolean;
	} = $props();

	const strings = useStrings();

	let copied = $state(false);
	let timer: ReturnType<typeof setTimeout> | undefined;

	async function copy() {
		try {
			await navigator.clipboard.writeText(code);
		} catch {
			return;
		}
		copied = true;
		clearTimeout(timer);
		timer = setTimeout(() => (copied = false), 1500);
	}
</script>

{#snippet copyButton(cls?: string)}
	<Button variant="ghost" size="icon-sm" aria-label={strings.copy} class={cls} onclick={copy}>
		{#if copied}<CheckIcon />{:else}<CopyIcon />{/if}
	</Button>
{/snippet}

<!-- Always dark, in both themes: the `dark` scope gives the card dark tokens. The copy button
     sits where Toast's close button does: centered 26px from the top and right. -->
<div
	bind:this={ref}
	data-slot="code-block"
	class={cn(
		'dark relative flex min-w-0 flex-col overflow-hidden rounded-card glass text-foreground',
		className
	)}
	{...restProps}
>
	{#if title}
		<div
			class="flex shrink-0 items-center justify-between gap-3 border-b border-glass-edge py-2 pr-2.5 pl-5"
		>
			<span class="truncate text-footnote font-medium text-muted-foreground">{title}</span>
			{@render copyButton()}
		</div>
	{:else}
		{@render copyButton('absolute top-2.5 right-2.5')}
	{/if}
	<pre
		class={cn(
			'min-h-0 overflow-auto p-(--panel-padding) font-mono text-footnote [tab-size:2]',
			!title && 'pr-12',
			wrap && 'break-words whitespace-pre-wrap'
		)}><code>{code}</code></pre>
	<span role="status" class="sr-only">{copied ? strings.copied : ''}</span>
</div>
