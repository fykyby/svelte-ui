<script lang="ts" module>
	import type { Content } from '#lib/utils.js';

	export type Question = {
		question: string;
		/** A string, or a snippet for links and emphasis. */
		answer: Content;
	};
</script>

<script lang="ts">
	import type { Snippet } from 'svelte';
	import Section from '../section/section.svelte';
	import type { SectionSpacing } from '../section/types.js';
	import SectionHeader from '../section/section-header.svelte';
	import * as Accordion from '#lib/components/accordion/index.js';
	import ContentView from '#lib/internal/content.svelte';
	import ReadingColumn from '#lib/internal/reading-column.svelte';
	import { cn } from '#lib/utils.js';

	type Props = {
		/**
		 * The layout. `default`: heading over the questions, in Article's reading-width column.
		 * `split`: heading on the left, questions on the right.
		 */
		variant?: 'default' | 'split';
		eyebrow?: Content;
		title?: Content;
		description?: Content;
		questions: Question[];
		/** Shows every answer, without the accordion. Good for a few short answers. */
		expanded?: boolean;
		/** Renders one question your own way, in place of the default. */
		item?: Snippet<[Question]>;
		tone?: 'default' | 'inverted';
		/** Space above and below: `compact` is about half. */
		spacing?: SectionSpacing;
		/** The section's id, to link to it: `#faq`. */
		id?: string;
		class?: string;
	};

	let {
		variant = 'default',
		eyebrow,
		title,
		description,
		questions,
		expanded = false,
		item,
		tone,
		spacing,
		id,
		class: className
	}: Props = $props();

	const split = $derived(variant === 'split');
	const hasHeader = $derived(!!(eyebrow || title || description));
</script>

<!-- Question and answer use the same type in both modes, so switching expanded changes only
     the behavior. Questions are h3, under the section's h2. -->
{#snippet list()}
	{#if expanded}
		<dl class="flex flex-col gap-12">
			{#each questions as question, i (i)}
				{#if item}
					{@render item(question)}
				{:else}
					<div class="flex flex-col gap-2">
						<dt class="text-body font-semibold text-foreground">{question.question}</dt>
						<dd class="text-body text-muted-foreground">
							<ContentView value={question.answer} />
						</dd>
					</div>
				{/if}
			{/each}
		</dl>
	{:else}
		<Accordion.Root type="single">
			{#each questions as question, i (i)}
				{#if item}
					{@render item(question)}
				{:else}
					<Accordion.Item value="question-{i}">
						<Accordion.Trigger level={3} class="text-body font-semibold">
							{question.question}
						</Accordion.Trigger>
						<Accordion.Content class="text-body">
							<ContentView value={question.answer} />
						</Accordion.Content>
					</Accordion.Item>
				{/if}
			{/each}
		</Accordion.Root>
	{/if}
{/snippet}

<Section {id} {tone} {spacing} class={className} data-slot="faq" data-variant={variant}>
	{#if split}
		<div class="grid items-start gap-16 lg:grid-cols-2">
			{#if hasHeader}<SectionHeader {eyebrow} {title} {description} />{/if}
			<div class={cn(!hasHeader && 'lg:col-start-2')}>{@render list()}</div>
		</div>
	{:else}
		<ReadingColumn>
			{#if hasHeader}<SectionHeader {eyebrow} {title} {description} centered class="mb-16" />{/if}
			{@render list()}
		</ReadingColumn>
	{/if}
</Section>
