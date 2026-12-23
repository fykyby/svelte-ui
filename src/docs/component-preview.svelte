<script lang="ts">
	import { CodeBlock, Tabs } from '#lib';
	import type { Demo } from './demos.js';
	import { cn } from '#lib/utils.js';

	let { id, demos, bleed }: { id: string; demos: Demo[]; bleed: boolean } = $props();
	let selected = $state<string>();
	const current = $derived(demos.find((demo) => demo.slug === selected) ?? demos[0]);
</script>

<section {id} aria-label="Example" class="scroll-mt-24">
	<Tabs.Root value="preview">
		<div class="flex flex-wrap items-center justify-between gap-3">
			<Tabs.List>
				<Tabs.Trigger value="preview">Preview</Tabs.Trigger>
				<Tabs.Trigger value="code">Code</Tabs.Trigger>
			</Tabs.List>
			{#if demos.length > 1}
				<!-- Variant switcher: changes both the preview and the code. -->
				<Tabs.Root bind:value={() => current.slug, (slug) => (selected = slug)}>
					<Tabs.List aria-label="Variant">
						{#each demos as demo (demo.slug)}
							<Tabs.Trigger value={demo.slug}>{demo.label}</Tabs.Trigger>
						{/each}
					</Tabs.List>
				</Tabs.Root>
			{/if}
		</div>
		<Tabs.Content value="preview">
			<div
				class={cn(
					'overflow-hidden rounded-dialog glass',
					!bleed && 'flex min-h-56 items-center justify-center p-8 sm:p-14'
				)}
			>
				<div class={cn(!bleed && 'flex w-full min-w-0 flex-col items-center')}>
					<current.component />
				</div>
			</div>
		</Tabs.Content>
		<Tabs.Content value="code">
			<CodeBlock.Root code={current.code} class="max-h-128" />
		</Tabs.Content>
	</Tabs.Root>
</section>
