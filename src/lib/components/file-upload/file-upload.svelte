<script lang="ts">
	import UploadIcon from '@lucide/svelte/icons/upload';
	import FileIcon from '@lucide/svelte/icons/file';
	import XIcon from '@lucide/svelte/icons/x';
	import type { HTMLAttributes } from 'svelte/elements';
	import { buttonVariants } from '#lib/components/button/variants.js';
	import { getField } from '#lib/components/field/context.svelte.js';
	import { cn, type WithElementRef } from '#lib/utils.js';
	import { useStrings } from '#lib/components/strings/context.js';

	type Props = WithElementRef<Omit<HTMLAttributes<HTMLDivElement>, 'children'>> & {
		/** The chosen files. */
		files?: File[];
		/** File types it takes, as for an input: `image/*`, `.pdf,.docx`. */
		accept?: string;
		/** Take more than one file. Without it, a new file replaces the one chosen. */
		multiple?: boolean;
		/** Largest file it takes, in bytes. */
		maxSize?: number;
		disabled?: boolean;
		/** Form field name, so the files submit with a form. */
		name?: string;
		/** The main line in the drop area. */
		label?: string;
		/** A second line, e.g. the types and size it takes. */
		description?: string;
		/** Files just added, by drop or the picker. Called before onReject for the same pick. */
		onAccept?: (files: File[]) => void;
		/** Files left out because of their type or size. Tell the person why. */
		onReject?: (files: File[]) => void;
	};

	const uid = $props.id();
	let {
		ref = $bindable(null),
		files = $bindable([]),
		accept,
		multiple = false,
		maxSize,
		disabled = false,
		name,
		label,
		description,
		onAccept,
		onReject,
		class: className,
		...restProps
	}: Props = $props();

	const strings = useStrings();

	// Inside a <Field>: its label, hint and error belong to the input.
	const field = getField();
	const inputId = $derived(field?.id ?? `file-upload-${uid}`);

	let input = $state<HTMLInputElement | null>(null);
	let dragging = $state(false);

	// The input's accept doesn't apply to dropped files, so check them the same way.
	function accepts(file: File) {
		if (maxSize !== undefined && file.size > maxSize) return false;
		if (!accept) return true;
		const type = file.type.toLowerCase();
		const fileName = file.name.toLowerCase();
		return accept.split(',').some((raw) => {
			const rule = raw.trim().toLowerCase();
			if (rule === '*' || rule === '*/*') return true;
			if (rule.startsWith('.')) return fileName.endsWith(rule);
			if (rule.endsWith('/*')) return type.startsWith(rule.slice(0, -1));
			return type === rule;
		});
	}

	function add(incoming: File[]) {
		const ok = incoming.filter(accepts);
		const rejected = incoming.filter((f) => !ok.includes(f));
		if (ok.length) {
			const added = multiple ? ok : ok.slice(0, 1);
			files = multiple ? [...files, ...added] : added;
			onAccept?.(added);
		}
		// Also when nothing was added: the browser has put the rejected files in the input.
		syncInput();
		if (rejected.length) onReject?.(rejected);
	}

	function remove(index: number) {
		files = files.filter((_, i) => i !== index);
	}

	// Keep the input holding the chosen files, so a form submits them.
	function syncInput() {
		if (!input) return;
		const transfer = new DataTransfer();
		files.forEach((f) => transfer.items.add(f));
		input.files = transfer.files;
	}
	// Follows changes from outside too, like clearing `files` after a submit.
	$effect(syncInput);

	function size(bytes: number) {
		if (bytes < 1024) return `${bytes} B`;
		if (bytes < 1024 * 1024) return `${Math.round(bytes / 1024)} KB`;
		return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
	}
</script>

<!-- A drop area that is the input's label, so a click anywhere in it opens the file picker. The
     input is hidden but holds focus: Tab reaches it, Space opens the picker and the area shows
     the focus ring. Chosen files are listed under it in rows the height of an Input, 8px apart,
     each with a remove button. -->
<div bind:this={ref} data-slot="file-upload" class={cn('grid gap-2', className)} {...restProps}>
	<label
		for={inputId}
		data-dragging={dragging ? '' : undefined}
		class={cn(
			'flex cursor-pointer flex-col items-center gap-3 rounded-card border-2 border-dashed border-input bg-fill p-(--card-padding) text-center transition-colors duration-200 ease-glass hover:bg-fill-strong has-focus-visible:focus-ring-shown data-dragging:border-primary data-dragging:bg-fill-strong',
			field?.invalid && 'border-destructive/60',
			disabled && 'pointer-events-none opacity-40'
		)}
		ondragenter={(e) => {
			e.preventDefault();
			dragging = true;
		}}
		ondragover={(e) => e.preventDefault()}
		ondragleave={(e) => {
			if (!e.currentTarget.contains(e.relatedTarget as Node)) dragging = false;
		}}
		ondrop={(e) => {
			e.preventDefault();
			dragging = false;
			add([...(e.dataTransfer?.files ?? [])]);
		}}
	>
		<span
			class="flex size-10 items-center justify-center rounded-control bg-fill-strong text-muted-foreground [&_svg]:size-4"
		>
			<UploadIcon />
		</span>
		<span class="flex flex-col gap-1">
			<span class="text-subhead font-medium text-foreground">{label ?? strings.dropFiles}</span>
			{#if description}
				<span class="text-footnote text-muted-foreground">{description}</span>
			{/if}
		</span>
		<input
			bind:this={input}
			type="file"
			class="sr-only"
			{accept}
			{multiple}
			{disabled}
			{name}
			{...field?.controlProps}
			id={inputId}
			onchange={(e) => add([...(e.currentTarget.files ?? [])])}
		/>
	</label>
	{#if files.length}
		<ul class="grid gap-2" aria-label={strings.chosenFiles}>
			{#each files as file, i (file.name + file.size + file.lastModified + i)}
				<li
					class="flex h-10 items-center gap-3 rounded-control glass-thin pr-1.5 pl-4 text-subhead"
				>
					<FileIcon class="size-4 shrink-0 text-muted-foreground" />
					<span class="min-w-0 flex-1 truncate">{file.name}</span>
					<span class="shrink-0 text-footnote text-muted-foreground tabular-nums">
						{size(file.size)}
					</span>
					<button
						type="button"
						class={buttonVariants({ variant: 'ghost', size: 'icon-xs' })}
						aria-label={strings.removeFile(file.name)}
						{disabled}
						onclick={() => remove(i)}
					>
						<XIcon />
					</button>
				</li>
			{/each}
		</ul>
	{/if}
</div>
