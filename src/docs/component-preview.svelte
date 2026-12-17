<script lang="ts">
	import { Button, Heading, Tabs, Text } from '#lib';
	import CopyIcon from '@lucide/svelte/icons/copy';
	import CheckIcon from '@lucide/svelte/icons/check';
	import type { DocEntry } from './registry.js';
	import { cn } from '#lib/utils.js';

	let { entry }: { entry: DocEntry } = $props();
	let copied = $state(false);
	let variantId = $state<string>();
	const current = $derived(
		entry.variants?.find((v) => v.id === variantId) ?? entry.variants?.[0] ?? entry
	);

	async function copy() {
		await navigator.clipboard.writeText(current.code);
		copied = true;
		setTimeout(() => (copied = false), 1500);
	}
</script>

<section id={entry.slug} class="scroll-mt-24">
	<div class="mb-6 px-2">
		<Heading.Root level={4} size="title-3">{entry.title}</Heading.Root>
		<Text.Root muted class="mt-1">{entry.description}</Text.Root>
	</div>
	<Tabs.Root value="preview">
		<div class="flex flex-wrap items-center justify-between gap-3">
			<Tabs.List>
				<Tabs.Trigger value="preview">Preview</Tabs.Trigger>
				<Tabs.Trigger value="code">Code</Tabs.Trigger>
			</Tabs.List>
			{#if entry.variants}
				<!-- Variant switcher: changes both the preview and the code. -->
				<Tabs.Root
					bind:value={() => variantId ?? entry.variants?.[0].id ?? '', (v) => (variantId = v)}
				>
					<Tabs.List aria-label="Variant">
						{#each entry.variants as v (v.id)}
							<Tabs.Trigger value={v.id}>{v.title}</Tabs.Trigger>
						{/each}
					</Tabs.List>
				</Tabs.Root>
			{/if}
		</div>
		<Tabs.Content value="preview">
			<div
				class={cn(
					'overflow-hidden rounded-dialog glass',
					!entry.bleed && 'flex min-h-56 items-center justify-center p-8 sm:p-14'
				)}
			>
				<div class={cn(!entry.bleed && 'flex w-full min-w-0 flex-col items-center')}>
					<current.demo />
				</div>
			</div>
		</Tabs.Content>
		<Tabs.Content value="code">
			<div class="relative">
				<Button.Root
					variant="ghost"
					size="icon-sm"
					class="absolute top-3 right-3 text-zinc-400 hover:bg-white/10 hover:text-zinc-50"
					aria-label="Copy code"
					onclick={copy}
				>
					{#if copied}<CheckIcon />{:else}<CopyIcon />{/if}
				</Button.Root>
				<pre
					class="max-h-[32rem] overflow-auto rounded-card bg-zinc-950/90 p-6 text-[13px] leading-relaxed text-zinc-100 shadow-[inset_0_1px_0_0_rgb(255_255_255/0.08)]"><code
						>{current.code}</code
					></pre>
			</div>
		</Tabs.Content>
	</Tabs.Root>
</section>
