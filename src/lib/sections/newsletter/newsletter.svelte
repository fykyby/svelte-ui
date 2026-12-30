<script lang="ts">
	import type { HTMLFormAttributes } from 'svelte/elements';
	import Section from '../section/section.svelte';
	import type { SectionSpacing } from '../section/types.js';
	import SectionHeader from '../section/section-header.svelte';
	import * as Field from '#lib/components/field/index.js';
	import Input from '#lib/components/input/input.svelte';
	import Button from '#lib/components/button/button.svelte';
	import ContentView from '#lib/internal/content.svelte';
	import { cn, type Content } from '#lib/utils.js';
	import { useStrings } from '#lib/components/strings/context.js';

	type Props = {
		/** `default`: text and form centered. `split`: text left, form right. */
		variant?: 'default' | 'split';
		/** Put the section in a glass panel. */
		card?: boolean;
		/** Small label above the title. */
		eyebrow?: Content;
		title: Content;
		description?: Content;
		/** Small print under the form, e.g. a link to your privacy policy. */
		note?: Content;
		/** The address typed in. */
		email?: string;
		/** Read by screen readers; the field shows `placeholder` instead. */
		label?: string;
		placeholder?: string;
		submitLabel?: string;
		/** Where the form posts, for a plain HTML form. */
		action?: HTMLFormAttributes['action'];
		method?: HTMLFormAttributes['method'];
		/** Handle the sign-up in script; call `event.preventDefault()` to stop the post. */
		onsubmit?: (event: SubmitEvent & { currentTarget: EventTarget & HTMLFormElement }) => void;
		tone?: 'default' | 'inverted';
		/** Space above and below: `compact` is about half. */
		spacing?: SectionSpacing;
		/** The section's id, to link to it: `#newsletter`. */
		id?: string;
		class?: string;
	};

	let {
		variant = 'default',
		card = false,
		eyebrow,
		title,
		description,
		note,
		email = $bindable(''),
		label,
		placeholder,
		submitLabel,
		action,
		method,
		onsubmit,
		tone,
		spacing,
		id,
		class: className
	}: Props = $props();

	const strings = useStrings();
</script>

<!-- Laid out like CTA: the same insets, header and split. -->
<Section {id} {tone} {spacing} class={className} data-slot="newsletter" data-variant={variant}>
	<div
		class={cn(
			variant === 'split'
				? 'grid items-center gap-16 lg:grid-cols-2'
				: 'flex flex-col items-center gap-8 text-center',
			card && 'rounded-dialog glass px-6 py-20 sm:px-16'
		)}
	>
		<SectionHeader {eyebrow} {title} {description} centered={variant === 'default'} />
		<form class="w-full max-w-md lg:justify-self-end" {action} {method} {onsubmit}>
			<Field.Root>
				<Field.Label class="sr-only">{label ?? strings.emailLabel}</Field.Label>
				<!-- Field and button share one row at every width, 12px apart like any row of controls.
				     The note follows 8px below, like every Field description. -->
				<div class="flex gap-3">
					<Input
						type="email"
						name="email"
						autocomplete="email"
						required
						placeholder={placeholder ?? strings.emailPlaceholder}
						bind:value={email}
						class="min-w-0 flex-1"
					/>
					<Button type="submit" class="shrink-0">{submitLabel ?? strings.subscribe}</Button>
				</div>
				{#if note}
					<!-- Centered under the row in both layouts: it captions the whole form. -->
					<Field.Description class="text-center"><ContentView value={note} /></Field.Description>
				{/if}
			</Field.Root>
		</form>
	</div>
</Section>
