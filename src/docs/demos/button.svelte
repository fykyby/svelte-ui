<script lang="ts">
	import { Button } from '#lib';
	import PlusIcon from '@lucide/svelte/icons/plus';
	import ArrowRightIcon from '@lucide/svelte/icons/arrow-right';
	import UploadIcon from '@lucide/svelte/icons/upload';

	let saving = $state(false);
	function save() {
		saving = true;
		setTimeout(() => (saving = false), 2000);
	}
</script>

<div class="flex flex-wrap items-center gap-3">
	<Button.Root>Default</Button.Root>
	<Button.Root variant="secondary">Secondary</Button.Root>
	<Button.Root variant="outline">Outline</Button.Root>
	<Button.Root variant="ghost">Ghost</Button.Root>
	<Button.Root variant="destructive">Destructive</Button.Root>
	<Button.Root variant="link">Link</Button.Root>
</div>
<div class="mt-4 flex flex-wrap items-center gap-3">
	<Button.Root size="sm">Small</Button.Root>
	<Button.Root size="lg">Large <ArrowRightIcon data-icon="inline-end" /></Button.Root>
	<Button.Root size="icon" variant="outline" aria-label="Add"><PlusIcon /></Button.Root>
	<Button.Root disabled>Disabled</Button.Root>
	<!-- loading: disabled, with a spinner in place of the label. -->
	<Button.Root loading={saving} onclick={save}>Save changes</Button.Root>
</div>
<div class="mt-4 flex flex-wrap items-center gap-3">
	<Button.Root href="#button" variant="secondary">Link styled as a button</Button.Root>
	<!-- child: render any element with button styling, here a label for a file input. -->
	<Button.Root
		variant="outline"
		class="has-[input:focus-visible]:outline-3 has-[input:focus-visible]:outline-ring/45"
	>
		{#snippet child({ props })}
			<label {...props}>
				<UploadIcon /> Upload file
				<input type="file" class="sr-only" />
			</label>
		{/snippet}
	</Button.Root>
</div>
