<script lang="ts">
	import { resolve } from '$app/paths';
	import ChevronRightIcon from '@lucide/svelte/icons/chevron-right';
	import { Badge, Button, Code, Collapsible, Heading, Link, Table, Text, cn } from '#lib';
	import { partId } from './api/headings.js';
	import type { ApiNamespace, ApiProp } from './api/types.js';

	let { api, class: className }: { api: ApiNamespace[]; class?: string } = $props();

	// Bits UI's props of menus and popovers fold away when there are this many.
	const FOLD = 12;

	/** `code` in a description, written with backticks. */
	const inline = (text: string) => text.split('`').map((part, i) => ({ part, code: i % 2 === 1 }));
</script>

{#snippet table(props: ApiProp[])}
	<div class="overflow-hidden rounded-card glass">
		<Table.Root class="min-w-2xl table-fixed">
			<Table.Header>
				<Table.Row>
					<Table.Head class="w-1/4">Prop</Table.Head>
					<Table.Head class="w-1/3">Type</Table.Head>
					<Table.Head>Description</Table.Head>
				</Table.Row>
			</Table.Header>
			<Table.Body>
				{#each props as prop (prop.name)}
					<Table.Row>
						<Table.Cell class="align-top whitespace-normal">
							<span class="flex flex-wrap items-center gap-1.5">
								<Code.Root>{prop.name}</Code.Root>
								{#if prop.required}<Badge.Root variant="secondary">Required</Badge.Root>{/if}
								{#if prop.bindable}<Badge.Root variant="outline">Bindable</Badge.Root>{/if}
							</span>
						</Table.Cell>
						<Table.Cell
							class="align-top font-mono text-footnote [overflow-wrap:anywhere] whitespace-normal text-muted-foreground"
						>
							{prop.type}
							{#if prop.default !== undefined}
								<span class="mt-1 block">
									<span class="font-sans">Default:</span>
									<span class="text-foreground">{prop.default}</span>
								</span>
							{/if}
						</Table.Cell>
						<Table.Cell class="align-top whitespace-normal">
							{#each inline(prop.description) as { part, code }, i (i)}
								{#if code}<Code.Root>{part}</Code.Root>{:else}{part}{/if}
							{/each}
						</Table.Cell>
					</Table.Row>
				{/each}
			</Table.Body>
		</Table.Root>
	</div>
{/snippet}

<section id="props" class={cn('scroll-mt-24', className)}>
	<div class="mb-12 px-2">
		<Heading.Root level={2}>Props</Heading.Root>
		<Text.Root muted class="mt-2">
			Every part also takes <Code.Root>class</Code.Root> and the attributes of the element it renders.
			See <Link.Root href={resolve('/docs/guides/[slug]', { slug: 'components' })}>
				How the components work
			</Link.Root>.
		</Text.Root>
	</div>
	<div class="grid grid-cols-1 gap-12">
		{#each api as namespace (namespace.name)}
			{@const plain = namespace.parts.filter((part) => !part.props.length)}
			{#each namespace.parts.filter((part) => part.props.length) as part (part.name)}
				{@const bits = part.props.filter((prop) => prop.bits && !prop.required)}
				{@const fold = bits.length > FOLD}
				{@const shown = fold ? part.props.filter((prop) => !bits.includes(prop)) : part.props}
				<div id={partId(namespace.name, part.name)} class="scroll-mt-24">
					<Heading.Root level={3} class="mb-6 px-2">{namespace.name}.{part.name}</Heading.Root>
					{#if shown.length}{@render table(shown)}{/if}
					{#if fold}
						<Collapsible.Root>
							<Collapsible.Trigger>
								{#snippet child({ props })}
									<Button.Root
										{...props}
										variant="ghost"
										class={cn('group', shown.length && 'mt-3')}
									>
										<ChevronRightIcon
											data-icon="inline-start"
											class="transition-transform duration-200 ease-glass group-data-[state=open]:rotate-90"
										/>
										{bits.length} props from Bits UI
									</Button.Root>
								{/snippet}
							</Collapsible.Trigger>
							<!-- In the page while closed, so the browser's search finds what's inside. -->
							<Collapsible.Content hiddenUntilFound>
								<div class="pt-3">{@render table(bits)}</div>
							</Collapsible.Content>
						</Collapsible.Root>
					{/if}
				</div>
			{/each}
			{#each namespace.types as type (type.name)}
				<div id={partId(namespace.name, type.name)} class="scroll-mt-24">
					<Heading.Root level={3} class="mb-6 px-2">{type.name} (type)</Heading.Root>
					{@render table(type.props)}
				</div>
			{/each}
			{#if plain.length}
				<Text.Root muted class="px-2">
					No props of their own:
					{#each plain as part, i (part.name)}{i ? ', ' : ' '}<Code.Root>
							{namespace.name}.{part.name}
						</Code.Root>{/each}.
				</Text.Root>
			{/if}
		{/each}
	</div>
</section>
