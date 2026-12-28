<script lang="ts">
	import XIcon from '@lucide/svelte/icons/x';
	import type { HTMLAttributes } from 'svelte/elements';
	import { getField } from '#lib/components/field/context.svelte.js';
	import { useStrings } from '#lib/components/strings/context.js';
	import { cn, type WithElementRef } from '#lib/utils.js';

	type Props = WithElementRef<Omit<HTMLAttributes<HTMLDivElement>, 'children'>> & {
		/** The tags. Each one is there only once. */
		value?: string[];
		/** Called with the tags after one is added or removed. */
		onValueChange?: (value: string[]) => void;
		/** Shown while there are no tags. */
		placeholder?: string;
		/** Form field name. Each tag submits under it. */
		name?: string;
		/** The most tags it takes. */
		max?: number;
		/** Which tags it takes, e.g. only email addresses. */
		validate?: (tag: string) => boolean;
		/** Tags left out by `validate` or `max`. They stay in the input. Tell the person why. */
		onReject?: (tags: string[]) => void;
		disabled?: boolean;
		/** Accessible name, outside a Field. */
		'aria-label'?: string;
	};

	let {
		ref = $bindable(null),
		value = $bindable([]),
		onValueChange,
		placeholder,
		name,
		max,
		validate,
		onReject,
		disabled = false,
		'aria-label': ariaLabel,
		class: className,
		...restProps
	}: Props = $props();

	const strings = useStrings();

	// Inside a <Field>: its label, hint and error belong to the input.
	const field = getField();

	let input = $state<HTMLInputElement | null>(null);
	let text = $state('');
	let status = $state('');

	function set(next: string[]) {
		value = next;
		onValueChange?.(next);
	}

	/** Adds each tag in the text; what isn't taken stays in the input. */
	function add(raw: string) {
		const next = [...value];
		const rejected: string[] = [];
		for (const tag of raw.split(/[,\n]/).map((part) => part.trim())) {
			if (!tag || next.includes(tag)) continue;
			if ((max !== undefined && next.length >= max) || validate?.(tag) === false) {
				rejected.push(tag);
			} else {
				next.push(tag);
			}
		}
		const added = next.slice(value.length);
		text = rejected.join(', ');
		if (added.length) {
			set(next);
			status = strings.tagAdded(added.join(', '));
		}
		if (rejected.length) onReject?.(rejected);
	}

	function remove(index: number) {
		const tag = value[index];
		set(value.filter((_, i) => i !== index));
		status = strings.tagRemoved(tag);
		// The button that had focus is gone.
		input?.focus();
	}

	function onkeydown(e: KeyboardEvent) {
		// While composing (Japanese, Chinese…), Enter picks the word.
		if (e.isComposing) return;
		// With nothing typed, Enter submits the form as usual.
		if (e.key === 'Enter' && text.trim()) {
			e.preventDefault();
			add(text);
		} else if (e.key === 'Backspace' && !text && !e.repeat && value.length) {
			remove(value.length - 1);
		}
	}

	// A comma ends a tag. Read from the text, not the key: phone keyboards don't report keys.
	function oninput(e: Event) {
		if (!(e as InputEvent).isComposing && text.includes(',')) add(text);
	}

	// The browser drops line breaks when it pastes into an input, so split a pasted list first.
	function onpaste(e: ClipboardEvent) {
		const pasted = e.clipboardData?.getData('text') ?? '';
		if (!/\n/.test(pasted.trim())) return;
		e.preventDefault();
		add(text + pasted);
	}

	// The whole field acts as the input.
	function focusInput(e: MouseEvent) {
		if (e.target === input || (e.target as Element).closest('button')) return;
		e.preventDefault();
		input?.focus();
	}
</script>

<!-- Free-form values, like emails or labels. Enter, a comma or leaving the field adds what is typed;
     Backspace in an empty input removes the last tag. One row is as tall as an Input, with 28px
     tags 6px in from its edge. -->
<div
	bind:this={ref}
	data-slot="tags-input"
	role="presentation"
	onmousedown={focusInput}
	class={cn(
		'relative flex min-h-10 w-full min-w-0 cursor-text flex-wrap items-center gap-1.5 rounded-field glass-thin p-1.5 text-subhead transition-[color,background-color,box-shadow,opacity] duration-200 ease-glass has-[input:focus-visible]:focus-ring-shown has-[input[aria-invalid=true]]:invalid-ring-shown',
		disabled && 'pointer-events-none opacity-40',
		className
	)}
	{...restProps}
>
	{#each value as tag, i (i)}
		<span
			data-slot="tags-input-tag"
			class="flex h-7 max-w-full min-w-0 cursor-default items-center gap-1 rounded-control bg-secondary pr-1 pl-3 text-footnote font-medium text-secondary-foreground"
		>
			<span class="truncate">{tag}</span>
			<button
				type="button"
				class="flex size-5 shrink-0 items-center justify-center rounded-control text-muted-foreground focus-ring transition-colors duration-200 ease-glass hover:bg-fill-strong hover:text-foreground"
				aria-label={strings.removeTag(tag)}
				{disabled}
				onclick={() => remove(i)}
			>
				<XIcon class="size-3" />
			</button>
		</span>
		{#if name}<input type="hidden" {name} value={tag} {disabled} />{/if}
	{/each}
	<input
		bind:this={input}
		bind:value={text}
		type="text"
		autocomplete="off"
		placeholder={value.length ? undefined : placeholder}
		{disabled}
		class="h-7 min-w-24 flex-1 bg-transparent px-2.5 outline-none placeholder:text-muted-foreground pointer-coarse:text-body"
		{...field?.controlProps}
		aria-label={ariaLabel}
		{onkeydown}
		{oninput}
		{onpaste}
		onblur={() => text.trim() && add(text)}
	/>
	<span role="status" class="sr-only">{status}</span>
</div>
